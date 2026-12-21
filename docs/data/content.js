/*
  NỘI DUNG HỌC — mỗi buổi học là một mục trong "sessions".
  Lịch: Thứ 2 và Thứ 5 hằng tuần, bắt đầu từ startDate. "date" là ngày học theo lịch (YYYY-MM-DD).
  Một buổi được tính "Hoàn thành" khi học viên làm xong cả 3 phần: Lý thuyết, Bài tập, Luyện nói.

  Cấu trúc một buổi:
    id, date, title, level
    grammar : sơ đồ tư duy. Mỗi nút là chuỗi "text" hoặc { t: "text", c: [nút con], k: "tip" }
              k: "tip" = ghi chú bổ sung (hiển thị khác màu).
              "A -> B" (từ tiếng Anh) sẽ hiện thành cặp từ có tô đuôi + nút nghe.
              "Ví dụ: a, b, c" sẽ hiện thành các từ bấm để nghe.
    vocab   : { w, form, ipa, pos, vi, ex, alt }  alt = từ học thuật / trang trọng tương đương
    quiz    : { lv: 1|2|3, q, a, opts, ex }   1 = cơ bản, 2 = trung bình, 3 = khó.
              opts rỗng = câu điền từ. Nhiều đáp án đúng: "a/b".
              Bài tập lấy 20 câu: 10 cơ bản + 5 trung bình + 5 khó (ngân hàng câu có thể nhiều hơn, mỗi lần làm sẽ trộn).
    speak   : { lv: 1|3, en, vi }   Bài nói lấy 10 câu: 4 cơ bản + 6 khó.

  syncUrl: dán link Google Apps Script vào đây để nhận tiến độ của học viên (tuỳ chọn).
*/
window.CONTENT = {
  syncUrl: "https://script.google.com/macros/s/AKfycbzvJ7yIXujRfJ8Jka7MNQxWvCV1IMu5NCbp0wuEa-LK7mBrViDj9xg0mJSYuU4runM/exec",   // ← dán link Apps Script (kết thúc bằng /exec) vào đây
  startDate: "2026-11-02",
  studyDays: [1, 4],   // 1 = Thứ 2, 4 = Thứ 5
  sessions: [
    {
      id: "np01",
      date: "2026-11-02",
      title: "NP01 - Hiện tại đơn",
      level: "A2–B1",
      grammar: {
        t: "NP01 - Hiện tại đơn",
        c: [
          { t: "Ghi chú (Note)", c: [
            { t: "Everyone / Anyone → động từ chia **số ít** (is, has, V-s)", c: ["Everyone is here.", "Anyone who wants coffee can come with me."] },
            { t: "These / Those khác gì This / That?", c: [
              "This / That + danh từ **số ít**: This book is mine.",
              "These / Those + danh từ **số nhiều**: These books are mine.",
              { t: "This / These = ở gần người nói · That / Those = ở xa người nói", k: "tip" }
            ]},
            { t: "The sun rises in the east.", c: [
              "The sun rises at 5:30 a.m. in summer.",
              { t: "Bản gốc: \"rises from the East\" → nói đúng là \"rises **in** the east\"", k: "fix" }
            ]},
            { t: "Cách dùng", c: [
              { t: "Sự thật hiển nhiên", c: ["Water boils at 100 degrees Celsius."] },
              { t: "Lặp đi lặp lại (thói quen)", c: ["I go to the gym three times a week."] },
              { t: "Lịch trình cố định", c: ["The train leaves at 7 a.m."] }
            ]},
            { t: "Phủ định: Do / does + not + V0 + O", c: ["I don't like spicy food.", "She doesn't work on Sundays."] },
            { t: "Phủ định với to be: am / is / are + not + N / Adj", c: ["I'm not tired.", "They aren't students."] },
            { t: "Cụm từ hay dùng", c: [
              { t: "I don't know + Wh-word + to V0 + O", c: [
                "I dunno what to do with this information. (dunno = don't know, văn nói)",
                "I don't know how to fix it.",
                { t: "Bản gốc: \"I dont know\" → \"I don't know\"; câu \"I dunno how can\" chưa hết → sửa thành \"I don't know how to + V0\"", k: "fix" }
              ]}
            ]},
            { t: "Câu hỏi đuôi", c: [
              "You're OK today, aren't you?",
              { t: "He goes to school every day, doesn't he?", c: [
                "Tường thuật: He said he went to school every day, didn't he?",
                { t: "Bản gốc: \"did not he?\" → câu hỏi đuôi phủ định viết tắt: \"didn't he?\"", k: "fix" },
                { t: "\"everyday\" (tính từ: thường ngày) ≠ \"every day\" (mỗi ngày) → goes to school **every day**", k: "fix" }
              ]}
            ]},
            { t: "Tính - Danh - Động - Trạng", c: [
              "I barely do my task. (barely = hầu như không)",
              { t: "Trạng từ tần suất đứng **trước** động từ thường, **sau** to be: I barely sleep. / She is always late.", k: "tip" }
            ]}
          ]},
          { t: "1. Trạng từ chỉ tần suất tương đối", c: [
            "Always (luôn luôn)",
            "Usually (thường xuyên)",
            "Often (thường)",
            { t: "Sometimes (thỉnh thoảng) — bổ sung để đủ thang tần suất", k: "tip" },
            "Hardly (hiếm khi)",
            "Never (không bao giờ)",
            { t: "Bản gốc lặp \"Hardly\" 2 lần — đã gộp và xếp theo thứ tự từ nhiều đến ít", k: "fix" }
          ]},
          { t: "2. Trạng từ chỉ tần suất cụ thể", c: [
            "Henry goes to the cinema twice a month. (Henry đi xem phim ở rạp 2 lần mỗi tháng.)",
            "The hour hand moves 12 times a day. (Kim chỉ giờ di chuyển 12 lần 1 ngày.)",
            "Spring comes once a year. (Mùa xuân tới mỗi năm 1 lần.)",
            { t: "once (1 lần) · twice (2 lần) · three times (3 lần) + a day / a week / a month", k: "tip" }
          ]},
          { t: "3. Trạng từ chỉ sự lặp đi lặp lại", c: [
            "Hourly, daily, weekly, monthly, quarterly, yearly (hàng giờ, hàng ngày, hàng tuần, hàng tháng, hàng quý, hàng năm)",
            "Every day, every week, every month, every year, every 10 years… (mỗi ngày, mỗi tuần, mỗi tháng, mỗi 10 năm)"
          ]}
        ]
      },
      quiz: [
        { lv: 1, q: "She ___ to work by bus every day.", a: "goes", opts: ["go", "going", "is go"], ex: "Ngôi 3 số ít (she) → goes." },
        { lv: 1, q: "My parents ___ coffee every morning.", a: "drink", opts: ["drinks", "drinking", "is drink"], ex: "My parents = số nhiều → drink (không thêm s)." },
        { lv: 1, q: "Everyone ___ ready for the trip.", a: "is", opts: ["are", "be", "am"], ex: "Everyone luôn đi với động từ số ít → is." },
        { lv: 1, q: "I ___ like spicy food.", a: "don't", opts: ["doesn't", "am not", "not"], ex: "I + don't + V0." },
        { lv: 1, q: "He ___ a student. He's a teacher.", a: "isn't", opts: ["doesn't", "don't", "aren't"], ex: "Sau là danh từ (a student) → dùng to be: isn't." },
        { lv: 1, q: "___ these your keys?", a: "Are", opts: ["Is", "Does", "Do"], ex: "These (số nhiều) → Are." },
        { lv: 1, q: "Water ___ at 100 degrees Celsius.", a: "boils", opts: ["boil", "is boiling", "boiled"], ex: "Sự thật hiển nhiên → hiện tại đơn; water là danh từ không đếm được → boils." },
        { lv: 1, q: "The train ___ (leave) at 7 a.m. every morning.", a: "leaves", opts: [], ex: "Lịch trình cố định → hiện tại đơn; the train → leaves." },
        { lv: 1, q: "She ___ (not / eat) meat.", a: "doesn't eat/does not eat", opts: [], ex: "She + doesn't + V0." },
        { lv: 1, q: "\"Hardly\" nghĩa là ___", a: "hiếm khi", opts: ["luôn luôn", "thường xuyên", "không bao giờ"], ex: "Hardly (ever) = hiếm khi." },

        { lv: 2, q: "She ___ late for class. (luôn luôn)", a: "is always", opts: ["always is", "always", "is often always"], ex: "Trạng từ tần suất đứng SAU to be: is always." },
        { lv: 2, q: "I go to the gym ___ a week.", a: "three times", opts: ["three time", "third times", "three timely"], ex: "Số lần: once, twice, three times + a week." },
        { lv: 2, q: "You're OK today, ___?", a: "aren't you", opts: ["don't you", "isn't it", "are you"], ex: "Mệnh đề khẳng định với are → đuôi phủ định aren't you." },
        { lv: 2, q: "These / Those đi với ___", a: "danh từ số nhiều", opts: ["danh từ số ít", "động từ", "tính từ"], ex: "These books, those cars…" },
        { lv: 2, q: "How often ___ your sister visit you?", a: "does", opts: ["do", "is", "are"], ex: "Câu hỏi với động từ thường, chủ ngữ ngôi 3 số ít → does." },

        { lv: 3, q: "He goes to school every day, ___?", a: "doesn't he", opts: ["didn't he", "isn't he", "does he"], ex: "goes (hiện tại đơn, khẳng định) → đuôi doesn't he." },
        { lv: 3, q: "A: Do you know how to use this app? — B: Honestly, I ___ what to do with it.", a: "don't know", opts: ["doesn't know", "not know", "am not know"], ex: "I don't know + wh-word + to V0." },
        { lv: 3, q: "Chọn câu ĐÚNG:", a: "My brother hardly ever eats breakfast.", opts: ["My brother eats hardly ever breakfast.", "My brother hardly ever eat breakfast.", "My brother doesn't hardly eat breakfast."], ex: "Trạng từ đứng trước động từ thường; my brother → eats; hardly đã mang nghĩa phủ định, không dùng thêm doesn't." },
        { lv: 3, q: "Chọn câu ĐÚNG:", a: "The sun rises in the east.", opts: ["The sun rises from the east.", "The sun rise in the east.", "The sun is rising in the east every day."], ex: "Sự thật hiển nhiên → hiện tại đơn; rise in the east." },
        { lv: 3, q: "Anyone who ___ late has to buy coffee for the team.", a: "is", opts: ["are", "be", "being"], ex: "Anyone → động từ số ít: is." }
      ],
      speak: [
        { lv: 1, en: "I usually get up at six.", vi: "Mình thường dậy lúc 6 giờ." },
        { lv: 1, en: "She doesn't drink coffee.", vi: "Cô ấy không uống cà phê." },
        { lv: 1, en: "Everyone is here.", vi: "Mọi người có mặt đủ rồi." },
        { lv: 1, en: "The bus leaves at seven.", vi: "Xe buýt chạy lúc 7 giờ." },
        { lv: 3, en: "I hardly ever eat breakfast because I'm always in a rush.", vi: "Mình hiếm khi ăn sáng vì lúc nào cũng vội." },
        { lv: 3, en: "Your sister calls your parents twice a week, doesn't she?", vi: "Chị bạn gọi cho bố mẹ 2 lần một tuần, phải không?" },
        { lv: 3, en: "Honestly, I don't know what to do with this information.", vi: "Thật lòng mình không biết làm gì với thông tin này." },
        { lv: 3, en: "These shoes are mine, but those over there aren't.", vi: "Đôi giày này là của mình, còn mấy đôi đằng kia thì không." },
        { lv: 3, en: "The coffee shop near my office opens at seven every morning.", vi: "Quán cà phê gần văn phòng mình mở cửa lúc 7 giờ mỗi sáng." },
        { lv: 3, en: "He goes to the gym every day, but he never eats healthy food.", vi: "Anh ấy đi tập gym mỗi ngày nhưng chẳng bao giờ ăn uống lành mạnh." }
      ]
    },
    {
      id: "np02",
      date: "2026-11-05",
      title: "NP02 - Đuôi \"s / es\"",
      level: "A2–B1",
      grammar: {
        t: "NP02 - Đuôi \"s / es\"",
        c: [
          { t: "Khi nào dùng?", c: [
            { t: "Danh từ số nhiều (đếm được)", c: ["a book -> two books"] },
            { t: "Chia động từ cho ngôi thứ 3 số ít", c: [
              "Ngôi thứ nhất = Người nói (I, we)",
              "Ngôi thứ hai = Người nghe (you)",
              "Ngôi thứ ba = Người được đề cập đến (he, she, it, Lan, my dog…)"
            ]},
            { t: "Sở hữu cách", c: [
              { t: "**'s** = Số ít (The cat**'s** tail) hoặc viết tắt của is / has (He**'s** nice)", c: ["Dinh Dinh's girlfriend"] },
              { t: "**s'** = Số nhiều đã có sẵn s (The cats**'** tails)", c: ["My parents' house"] }
            ]}
          ]},
          { t: "Thêm vào đuôi như thế nào cho đúng?", c: [
            { t: "Danh từ số nhiều (đếm được)", c: [
              { t: "Thêm **-es** khi kết thúc bằng -s, -ss, -sh, -ch, -x, -z", c: [
                "Bus -> Buses", "Class -> Classes", "Dish -> Dishes", "Watch -> Watches", "Box -> Boxes", "Quiz -> Quizzes",
                { t: "Có ngoại lệ", c: ["Stomach -> Stomachs", { t: "Vì -ch ở đây đọc là /k/, nên chỉ thêm -s", k: "tip" }] }
              ]},
              "Thêm **-s** vào đa số các case còn lại",
              { t: "Danh từ kết thúc = -y", c: [
                { t: "Phụ âm + \"y\" -> -ies", c: ["Party -> Parties", "Baby -> Babies", "Country -> Countries", { t: "Bản gốc: \"Parites\" → Parties", k: "fix" }] },
                { t: "Nguyên âm + \"y\" -> -s", c: ["Boy -> Boys", "Toy -> Toys", "Day -> Days"] }
              ]},
              { t: "Danh từ kết thúc = -f / -fe -> **-ves**", c: [
                "Wife -> Wives", "Knife -> Knives", "Leaf -> Leaves",
                { t: "Có ngoại lệ", c: ["Roof -> Roofs", "Chief -> Chiefs", "Belief -> Beliefs"] }
              ]}
            ]},
            { t: "Chia động từ cho ngôi thứ 3 số ít", c: [
              { t: "Thêm **-es** khi kết thúc bằng -s, -ss, -sh, -ch, -x, -z", c: ["Miss -> Misses", "Wash -> Washes", "Fix -> Fixes"] },
              "Thêm **-s** vào đa số các case còn lại",
              { t: "Động từ kết thúc = -y", c: [
                { t: "Phụ âm + \"y\" -> -ies", c: ["Study -> Studies", "Cry -> Cries"] },
                { t: "Nguyên âm + \"y\" -> -s", c: ["Play -> Plays"] }
              ]}
            ]}
          ]},
          { t: "Phát âm sao cho đúng?", c: [
            { t: "Phát âm **/s/**", c: ["Âm cuối vô thanh: /p/, /t/, /k/, /f/, /θ/", "Ví dụ: books, cats, cups, laughs, months"] },
            { t: "Phát âm **/ɪz/**", c: ["Âm cuối xuýt: /s/, /z/, /ʃ/, /ʒ/, /tʃ/, /dʒ/", "Ví dụ: buses, roses, dishes, garages, watches, judges"] },
            { t: "Phát âm **/z/**", c: ["Nguyên âm và các phụ âm hữu thanh còn lại", "Ví dụ: dogs, pens, rooms, plays, loves"] },
            { t: "Xét theo **âm** cuối, không theo chữ cái cuối: laugh kết thúc bằng âm /f/ nên laughs đọc /s/", k: "tip" }
          ]},
          { t: "Hay nhầm khi nói", k: "tip", c: [
            { t: "**'s** sở hữu khác **'s** viết tắt", c: ["Lan's phone = điện thoại của Lan", "Lan's busy = Lan is busy", "Lan's finished = Lan has finished"] },
            { t: "Chủ ngữ số nhiều → động từ **không** thêm s", c: ["My parents live in Da Lat. (không phải lives)"] },
            { t: "Sau does / doesn't / can / will → động từ nguyên mẫu", c: ["Does she work here? (không phải works)", "He can speak English. (không phải speaks)"] },
            { t: "Everyone / nobody / each → ngôi 3 số ít", c: ["Everyone loves this song."] },
            { t: "Số nhiều bất quy tắc — không thêm s", c: ["Child -> Children", "Person -> People", "Man -> Men"] }
          ]}
        ]
      },
      quiz: [
        { lv: 1, q: "I have three ___ in my bag.", a: "boxes", opts: ["boxs", "boxies", "box"], ex: "box tận cùng -x → thêm -es." },
        { lv: 1, q: "There are many beautiful ___ in Southeast Asia.", a: "countries", opts: ["countrys", "countryes", "country"], ex: "Phụ âm (r) + y → bỏ y, thêm -ies." },
        { lv: 1, q: "The kids left their ___ all over the floor.", a: "toys", opts: ["toies", "toyes", "toy"], ex: "Nguyên âm (o) + y → chỉ thêm -s." },
        { lv: 1, q: "Be careful with those ___!", a: "knives", opts: ["knifes", "knifies", "knive"], ex: "-fe → -ves." },
        { lv: 1, q: "My brother ___ TV every evening.", a: "watches", opts: ["watchs", "watch", "watchies"], ex: "Ngôi 3 số ít (my brother), watch tận cùng -ch → -es." },
        { lv: 1, q: "She ___ English at university.", a: "studies", opts: ["studys", "study", "studyes"], ex: "Ngôi 3 số ít, phụ âm + y → -ies." },
        { lv: 1, q: "I ___ badminton with my friends on Saturdays.", a: "play", opts: ["plays", "playes", "plaies"], ex: "Chủ ngữ I là ngôi thứ nhất → không thêm s." },
        { lv: 1, q: "We have two ___ (class) on Monday morning.", a: "classes", opts: [], ex: "-ss → thêm -es." },
        { lv: 1, q: "In autumn, the ___ (leaf) turn yellow.", a: "leaves", opts: [], ex: "-f → -ves." },
        { lv: 1, q: "Đuôi s trong \"books\" đọc là ___", a: "/s/", opts: ["/z/", "/ɪz/"], ex: "Âm cuối /k/ vô thanh → /s/." },
        { lv: 1, q: "Đuôi s trong \"pens\" đọc là ___", a: "/z/", opts: ["/s/", "/ɪz/"], ex: "Âm cuối /n/ hữu thanh → /z/." },
        { lv: 1, q: "Đuôi es trong \"dishes\" đọc là ___", a: "/ɪz/", opts: ["/s/", "/z/"], ex: "Âm cuối /ʃ/ là âm xuýt → /ɪz/." },
        { lv: 1, q: "Is this Lan___ phone? (của Lan)", a: "'s", opts: ["s'", "s", "es"], ex: "Lan là số ít → sở hữu dùng 's." },

        { lv: 2, q: "The old houses in Hoi An have yellow ___.", a: "roofs", opts: ["rooves", "roofes", "roofies"], ex: "roof là ngoại lệ của -f: chỉ thêm -s." },
        { lv: 2, q: "We had dinner at my ___ house last night. (nhà của bố mẹ tôi)", a: "parents'", opts: ["parent's", "parents's", "parents"], ex: "parents đã có s (số nhiều) → chỉ thêm dấu '." },
        { lv: 2, q: "Đuôi s trong \"laughs\" đọc là ___", a: "/s/", opts: ["/z/", "/ɪz/"], ex: "laugh kết thúc bằng ÂM /f/ (vô thanh) → /s/. Xét âm, không xét chữ gh." },
        { lv: 2, q: "Đuôi es trong \"garages\" đọc là ___", a: "/ɪz/", opts: ["/s/", "/z/"], ex: "Âm cuối /ʒ/ hoặc /dʒ/ là âm xuýt → /ɪz/." },
        { lv: 2, q: "Từ nào có đuôi s đọc KHÁC các từ còn lại?", a: "cats", opts: ["dogs", "rooms", "loves"], ex: "cats đọc /s/ (âm /t/ vô thanh); dogs, rooms, loves đọc /z/." },
        { lv: 2, q: "My little sister ___ (cry) every time she gets a shot.", a: "cries", opts: [], ex: "Ngôi 3 số ít, phụ âm + y → -ies." },

        { lv: 3, q: "A: \"Does she ___ near here?\" — B: \"Yeah, just around the corner.\"", a: "live", opts: ["lives", "living", "lived"], ex: "Sau does → động từ nguyên mẫu. Chữ s đã nằm ở does rồi." },
        { lv: 3, q: "My parents ___ in Da Lat, but my sister ___ in Saigon.", a: "live / lives", opts: ["lives / live", "live / live", "lives / lives"], ex: "parents số nhiều → live; my sister ngôi 3 số ít → lives." },
        { lv: 3, q: "\"Lan's coming with us tonight.\" — 's ở đây là ___", a: "is (Lan is coming)", opts: ["sở hữu (của Lan)", "has (Lan has coming)", "đuôi số nhiều"], ex: "Sau 's là V-ing → 's = is. Nếu sau là V3 (Lan's finished) thì 's = has." },
        { lv: 3, q: "A: \"Whose bags are these?\" — B: \"They're the ___ bags.\" (túi của các học sinh)", a: "students'", opts: ["student's", "students's", "students"], ex: "Nhiều học sinh → students (đã có s) → thêm ' thành students'." },
        { lv: 3, q: "Chọn câu ĐÚNG:", a: "Everyone in my class watches Netflix.", opts: ["Everyone in my class watch Netflix.", "My friends watches Netflix every night.", "He don't watch Netflix."], ex: "Everyone là ngôi 3 số ít → watches. My friends số nhiều → watch. He → doesn't." },
        { lv: 3, q: "A: \"Where are the kids?\" — B: \"The ___ (child) are playing in the park.\"", a: "children", opts: [], ex: "child → children: số nhiều bất quy tắc, không thêm s (không viết childs / childrens)." }
      ],
      speak: [
        { lv: 1, en: "She watches movies on Sundays.", vi: "Cô ấy xem phim vào Chủ nhật. (watches /ɪz/)" },
        { lv: 1, en: "My brother likes cats and dogs.", vi: "Anh tôi thích chó và mèo. (likes /s/, cats /s/, dogs /z/)" },
        { lv: 1, en: "The buses are full today.", vi: "Hôm nay xe buýt đầy người. (buses /ɪz/)" },
        { lv: 1, en: "He plays the guitar at night.", vi: "Anh ấy chơi guitar buổi tối. (plays /z/)" },
        { lv: 3, en: "My parents' house is about two hours from the city, so I only go back on weekends.", vi: "Nhà bố mẹ tôi cách thành phố khoảng hai tiếng nên tôi chỉ về vào cuối tuần." },
        { lv: 3, en: "She studies so hard that she misses most of the parties.", vi: "Cô ấy học chăm đến mức bỏ lỡ hầu hết các bữa tiệc." },
        { lv: 3, en: "Honestly, the judges loved the babies' costumes more than the dancers' songs.", vi: "Thật lòng mà nói, giám khảo thích trang phục của các em bé hơn bài hát của các vũ công." },
        { lv: 3, en: "He fixes old watches and sells them to tourists at the night market.", vi: "Anh ấy sửa đồng hồ cũ và bán cho khách du lịch ở chợ đêm." },
        { lv: 3, en: "Lan's coming later because she still has to wash the dishes.", vi: "Lan sẽ đến sau vì cô ấy vẫn phải rửa bát." },
        { lv: 3, en: "Our teacher gives us quizzes every week, and nobody really likes them.", vi: "Cô giáo cho chúng tôi kiểm tra ngắn mỗi tuần, và chẳng ai thích cả." }
      ]
    },
    {
      id: "np03",
      date: "2026-11-09",
      title: "NP03 - Quá khứ đơn và Hiện tại hoàn thành",
      level: "B1",
      grammar: {
        t: "NP03 - Quá khứ đơn và Hiện tại hoàn thành",
        c: [
          { t: "Tổng quan", c: [
            { t: "Quá khứ đơn", c: [
              { t: "Nhấn mạnh hành động, sự vật đã bắt đầu và đã kết thúc ở quá khứ (thời điểm xác định)", c: [
                { t: "Bản gốc ghi \"thời điểm 0 xác định\" — quá khứ đơn đi với thời điểm **xác định**: yesterday, last week, in 2022, two days ago", k: "fix" }
              ]},
              { t: "Hiểu đơn giản", c: ["Kể lại việc đã xảy ra rồi thôi → Hết → Không còn liên quan đến hiện tại"] },
              { t: "Ví dụ", c: [
                "I lived in Hue for two years. (Mình từng sống ở Huế 2 năm — giờ không còn sống ở đó.)",
                "I was a terrorist in that game. (Ván game đó mình chơi phe khủng bố.)",
                { t: "Bản gốc: \"I was a terrorism\" → terrorism = chủ nghĩa khủng bố; chỉ người phải là **terrorist**", k: "fix" }
              ]},
              "Công thức: S + V2/ed"
            ]},
            { t: "Hiện tại hoàn thành", c: [
              { t: "Nhấn mạnh kết quả, trải nghiệm hoặc sự việc bắt đầu trong quá khứ nhưng vẫn có liên hệ với hiện tại", c: ["Bắt đầu ở quá khứ và vẫn còn ở hiện tại = Chưa kết thúc"] },
              { t: "Hiểu đơn giản", c: ["Kể lại việc ở quá khứ và muốn nhấn mạnh rằng việc đó có ảnh hưởng, tác động đến hiện tại"] },
              { t: "Ví dụ", c: [
                "I have lived in Saigon for five years. (Mình sống ở Sài Gòn được 5 năm rồi — vẫn đang sống.)",
                { t: "Bản gốc: \"I have been a terrorism\" → sai từ (terrorism); đã thay bằng ví dụ đời thường", k: "fix" }
              ]},
              "Công thức: S + have / has + V3/ed"
            ]}
          ]},
          { t: "Một mối quan hệ đặc biệt: Present Perfect → Past Simple", c: [
            { t: "Khi nói lần đầu về một trải nghiệm, ta thường dùng Present Perfect. Khi hỏi thời gian của trải nghiệm, chuyển sang Past Simple.", c: [
              "A: Have you ever visited Japan?",
              "B: Yes, I have.",
              "A: When did you go?",
              "B: I went there in 2022.",
              { t: "VD 2", c: ["A: Have you ever studied at Indo?", "B: Yes, I studied there last year."] }
            ]},
            { t: "Giải thích", c: [
              "Have you ever visited…? → Hỏi trải nghiệm tính đến hiện tại.",
              "When did you go? → Hỏi một thời điểm cụ thể trong quá khứ."
            ]},
            { t: "Dấu hiệu: yesterday, last…, …ago, in 2022 → Quá khứ đơn · ever, never, already, yet, just, since, for → Hiện tại hoàn thành", k: "tip" }
          ]}
        ]
      },
      quiz: [
        { lv: 1, q: "I ___ to Da Lat last summer.", a: "went", opts: ["have gone", "go", "have went"], ex: "last summer = thời điểm xác định → Quá khứ đơn." },
        { lv: 1, q: "She ___ in Hanoi since 2020.", a: "has lived", opts: ["lived", "lives", "is live"], ex: "since 2020 → bắt đầu ở quá khứ, vẫn còn → Hiện tại hoàn thành." },
        { lv: 1, q: "Have you ever ___ sushi?", a: "eaten", opts: ["ate", "eat", "eating"], ex: "Have + V3: eat – ate – eaten." },
        { lv: 1, q: "We ___ that movie yesterday.", a: "watched", opts: ["have watched", "watch", "watching"], ex: "yesterday → Quá khứ đơn." },
        { lv: 1, q: "I ___ my homework yet.", a: "haven't finished", opts: ["didn't finish", "don't finish", "hasn't finished"], ex: "yet (câu phủ định) → Hiện tại hoàn thành; I → haven't." },
        { lv: 1, q: "A: When ___ you arrive? — B: At 9 p.m.", a: "did", opts: ["have", "do", "has"], ex: "Hỏi thời điểm cụ thể (When…?) → Quá khứ đơn: did." },
        { lv: 1, q: "They ___ (buy) a new car two weeks ago.", a: "bought", opts: [], ex: "two weeks ago → Quá khứ đơn: buy – bought." },
        { lv: 1, q: "He ___ (just / call) me.", a: "has just called/'s just called", opts: [], ex: "just → Hiện tại hoàn thành: has just called." },
        { lv: 1, q: "Công thức Hiện tại hoàn thành là ___", a: "S + have/has + V3/ed", opts: ["S + V2/ed", "S + was/were + V-ing", "S + had + V3/ed"], ex: "Hiện tại hoàn thành: have/has + V3." },
        { lv: 1, q: "Từ nào thường đi với Quá khứ đơn?", a: "yesterday", opts: ["since", "ever", "yet"], ex: "yesterday = thời điểm xác định trong quá khứ." },

        { lv: 2, q: "I ___ this teacher for three years, and I still love her classes.", a: "have known", opts: ["knew", "know", "had known"], ex: "for three years + vẫn còn (still) → Hiện tại hoàn thành." },
        { lv: 2, q: "A: Have you seen my phone? — B: Yes, I ___ it on the table a minute ago.", a: "saw", opts: ["have seen", "see", "had seen"], ex: "a minute ago → thời điểm xác định → Quá khứ đơn." },
        { lv: 2, q: "I ___ to three concerts this year.", a: "have been", opts: ["went", "go", "was"], ex: "this year chưa kết thúc → Hiện tại hoàn thành." },
        { lv: 2, q: "She ___ in Saigon from 2015 to 2019.", a: "lived", opts: ["has lived", "lives", "has been living"], ex: "from 2015 to 2019 = đã kết thúc → Quá khứ đơn." },
        { lv: 2, q: "Câu nào hỏi về TRẢI NGHIỆM?", a: "Have you ever tried bánh xèo?", opts: ["Did you try bánh xèo yesterday?", "Do you try bánh xèo?", "Were you trying bánh xèo?"], ex: "Have you ever + V3 → hỏi trải nghiệm tính đến hiện tại." },

        { lv: 3, q: "A: Have you ever been to Japan? — B: Yes, I ___ there in 2022.", a: "went", opts: ["have gone", "have been", "go"], ex: "Trả lời thời điểm cụ thể (in 2022) → chuyển sang Quá khứ đơn." },
        { lv: 3, q: "Chọn câu ĐÚNG:", a: "I have lived here since 2019.", opts: ["I have lived here in 2019.", "I live here since 2019.", "I lived here since 2019."], ex: "since + mốc → Hiện tại hoàn thành; in 2019 thì phải dùng Quá khứ đơn." },
        { lv: 3, q: "Chọn câu ĐÚNG:", a: "I saw that movie last week.", opts: ["I have seen that movie last week.", "I have saw that movie last week.", "I seen that movie last week."], ex: "last week → Quá khứ đơn; không dùng Hiện tại hoàn thành với thời điểm xác định." },
        { lv: 3, q: "\"I was a teacher for five years.\" nghĩa là ___", a: "Bây giờ không còn làm giáo viên nữa", opts: ["Bây giờ vẫn đang làm giáo viên", "Sắp làm giáo viên", "Chưa từng làm giáo viên"], ex: "Quá khứ đơn = đã kết thúc. Nếu vẫn đang làm: I have been a teacher for five years." },
        { lv: 3, q: "A: How long ___ you ___ each other? — B: Since high school.", a: "have / known", opts: ["did / know", "do / know", "have / knew"], ex: "How long… since → Hiện tại hoàn thành: have known." }
      ],
      speak: [
        { lv: 1, en: "I went to the beach last weekend.", vi: "Cuối tuần trước mình đi biển." },
        { lv: 1, en: "Have you ever been to Japan?", vi: "Bạn đã từng đến Nhật chưa?" },
        { lv: 1, en: "She has lived here since 2020.", vi: "Cô ấy sống ở đây từ năm 2020." },
        { lv: 1, en: "I haven't finished my homework yet.", vi: "Mình chưa làm xong bài tập." },
        { lv: 3, en: "I've been to Da Nang twice, but I went there for work both times.", vi: "Mình đến Đà Nẵng 2 lần rồi, nhưng cả 2 lần đều đi công tác." },
        { lv: 3, en: "Have you ever tried durian? I tried it last summer and loved it.", vi: "Bạn ăn sầu riêng bao giờ chưa? Mình ăn hè năm ngoái và mê luôn." },
        { lv: 3, en: "We've known each other since high school, so we're really close.", vi: "Tụi mình quen nhau từ hồi cấp 3 nên rất thân." },
        { lv: 3, en: "I lost my phone yesterday, and I still haven't found it.", vi: "Hôm qua mình làm mất điện thoại, và vẫn chưa tìm thấy." },
        { lv: 3, en: "She hasn't called me since she moved to Singapore.", vi: "Từ khi chuyển sang Singapore, cô ấy chưa gọi cho mình lần nào." },
        { lv: 3, en: "How long have you worked at this company?", vi: "Bạn làm ở công ty này được bao lâu rồi?" }
      ]
    },
    {
      id: "np03-02",
      date: "2026-11-09",
      title: "NP03.02 - Đuôi \"ed\" - V3",
      level: "A2–B1",
      grammar: {
        t: "NP03.02 - Đuôi \"ed\" - V3",
        c: [
          { t: "Tổng quan các dạng động từ", c: [
            "V0 → Không to, không chia, không ing, không làm gì cả (dùng sau do/does, can, will…)",
            "V1 → Nguyên mẫu, base form (cột 1 trong bảng động từ)",
            "V2 → Past simple (quá khứ đơn)",
            { t: "V3 → Past participle (quá khứ phân từ)", c: [
              { t: "Bản gốc: \"Past participant\" → thuật ngữ đúng là \"Past **participle**\"", k: "fix" }
            ]}
          ]},
          { t: "Động từ có quy tắc", c: [
            { t: "V2 = V3 (thêm -ed)", c: [
              { t: "Thông thường thêm -ed", c: ["Work -> Worked", "Touch -> Touched"] },
              { t: "Kết thúc bằng -e, thêm -d", c: ["Live -> Lived"] },
              { t: "Phụ âm + y → -ied", c: ["Study -> Studied"] },
              { t: "Nguyên âm + y → -ed", c: ["Play -> Played"] },
              { t: "Gấp đôi phụ âm cuối trong một số trường hợp (xem nhánh 5)", c: [
                "Stop -> Stopped", "Plan -> Planned",
                { t: "Có ngoại lệ", c: ["Visit -> Visited", "Open -> Opened"] }
              ]}
            ]}
          ]},
          { t: "Động từ bất quy tắc", c: [
            { t: "V1 = V2 = V3", c: ["Let - Let - Let", "Put - Put - Put", "Hurt - Hurt - Hurt"] },
            { t: "V2 = V3, khác V1", c: [
              "Think - Thought - Thought", "Buy - Bought - Bought", "Sleep - Slept - Slept", "Teach - Taught - Taught",
              { t: "Bản gốc có Touch / Watch / Walk ở nhóm này — đây là động từ **có quy tắc** (touched, watched, walked); đã thay bằng ví dụ bất quy tắc", k: "fix" }
            ]},
            { t: "V1 = V3, khác V2", c: ["Come - Came - Come", "Run - Ran - Run", "Become - Became - Become"] },
            { t: "V1 khác V2 khác V3", c: ["Do - Did - Done", "See - Saw - Seen", "Go - Went - Gone", "Eat - Ate - Eaten", "Write - Wrote - Written"] }
          ]},
          { t: "Phát âm như nào cho đúng?", c: [
            { t: "Phát âm **/ɪd/**", c: ["Sau âm /t/, /d/", "Ví dụ: wanted, needed, decided"] },
            { t: "Phát âm **/t/**", c: ["Sau âm vô thanh (trừ /t/): /p/, /k/, /f/, /s/, /ʃ/, /tʃ/", "Ví dụ: worked, watched, laughed"] },
            { t: "Phát âm **/d/**", c: ["Sau nguyên âm hoặc âm hữu thanh (trừ /d/)", "Ví dụ: played, cleaned, loved"] }
          ]},
          { t: "Gấp đôi phụ âm cuối", c: [
            { t: "Động từ 1 âm tiết", c: [
              { t: "Kết thúc bằng 1 nguyên âm + 1 phụ âm → **gấp đôi**", c: ["Stop -> Stopped", "Plan -> Planned", "Shop -> Shopped"] },
              { t: "**Không** gấp đôi khi:", c: [
                { t: "Kết thúc bằng 2 phụ âm (r + k, l + p…)", c: ["Work -> Worked", "Help -> Helped"] },
                { t: "Có 2 nguyên âm trước phụ âm cuối (a + i…)", c: ["Rain -> Rained"] },
                { t: "Kết thúc bằng y, x, w", c: ["Play -> Played", "Fix -> Fixed", "Snow -> Snowed"] }
              ]},
              { t: "Bản gốc xếp work, help, rain, play, fix, snow dưới \"Gấp đôi phụ âm cuối\" — đây là các trường hợp **không** gấp đôi; đã tách thành 2 nhóm", k: "fix" }
            ]},
            { t: "Động từ 2 âm tiết trở lên", c: [
              { t: "Trọng âm ở âm tiết cuối + kết thúc bằng 1 nguyên âm + 1 phụ âm → **gấp đôi**", c: [
                "Prefer -> Preferred", "Admit -> Admitted", "Begin -> Beginning",
                { t: "begin là động từ bất quy tắc (began – begun), chỉ gấp đôi khi thêm -ing: beginning", k: "tip" }
              ]},
              { t: "Trọng âm **không** ở âm tiết cuối → không gấp đôi", c: [
                "Offer -> Offered", "Open -> Opened", "Visit -> Visited",
                { t: "Bản gốc: \"Opended\" → Opened", k: "fix" }
              ]}
            ]},
            { t: "Ngoại lệ cần biết", c: [
              { t: "Anh Anh gấp đôi -l, Anh Mỹ thì không", c: [
                "Travelled (UK) – Traveled (US)",
                "Cancelled (UK) – Canceled (US)",
                "Labelled (UK) – Labeled (US)",
                "Modelled (UK) – Modeled (US)"
              ]}
            ]}
          ]}
        ]
      },
      quiz: [
        { lv: 1, q: "Yesterday I ___ until 10 p.m.", a: "worked", opts: ["work", "works", "workked"], ex: "work → worked (2 phụ âm cuối r + k, không gấp đôi)." },
        { lv: 1, q: "She ___ English at university.", a: "studied", opts: ["studyed", "studies", "studed"], ex: "Phụ âm + y → -ied: studied." },
        { lv: 1, q: "We ___ football after school yesterday.", a: "played", opts: ["plaied", "playd", "plays"], ex: "Nguyên âm + y → -ed: played." },
        { lv: 1, q: "The bus ___ suddenly.", a: "stopped", opts: ["stoped", "stopt", "stops"], ex: "1 âm tiết, 1 nguyên âm + 1 phụ âm → gấp đôi: stopped." },
        { lv: 1, q: "V2 của \"go\" là ___", a: "went", opts: ["goed", "gone", "go"], ex: "go – went – gone." },
        { lv: 1, q: "V3 của \"eat\" là ___", a: "eaten", opts: ["ate", "eated", "eat"], ex: "eat – ate – eaten." },
        { lv: 1, q: "V2 của \"buy\" là ___ (gõ đáp án)", a: "bought", opts: [], ex: "buy – bought – bought." },
        { lv: 1, q: "V3 của \"write\" là ___ (gõ đáp án)", a: "written", opts: [], ex: "write – wrote – written." },
        { lv: 1, q: "Đuôi -ed trong \"wanted\" đọc là ___", a: "/ɪd/", opts: ["/t/", "/d/"], ex: "Sau âm /t/ → /ɪd/." },
        { lv: 1, q: "Đuôi -ed trong \"played\" đọc là ___", a: "/d/", opts: ["/t/", "/ɪd/"], ex: "Sau nguyên âm → /d/." },

        { lv: 2, q: "Đuôi -ed trong \"laughed\" đọc là ___", a: "/t/", opts: ["/d/", "/ɪd/"], ex: "laugh kết thúc bằng âm /f/ (vô thanh) → /t/." },
        { lv: 2, q: "Động từ nào có V1 = V2 = V3?", a: "put", opts: ["run", "come", "see"], ex: "put – put – put." },
        { lv: 2, q: "Từ nào viết ĐÚNG?", a: "preferred", opts: ["prefered", "preferd", "preferrd"], ex: "preFER: trọng âm ở âm tiết cuối → gấp đôi r." },
        { lv: 2, q: "Từ nào viết ĐÚNG?", a: "visited", opts: ["visitted", "visitied", "visted"], ex: "VIsit: trọng âm không ở âm tiết cuối → không gấp đôi." },
        { lv: 2, q: "Run – ___ – Run", a: "Ran", opts: ["Runned", "Rang", "Run"], ex: "run – ran – run (V1 = V3)." },

        { lv: 3, q: "A: Did you go out last night? — B: No, I ___ at home and ___ a movie.", a: "stayed / watched", opts: ["staied / watched", "stayed / watch", "stay / watched"], ex: "stay → stayed (nguyên âm + y); watch → watched." },
        { lv: 3, q: "Chọn câu ĐÚNG:", a: "I've already eaten lunch.", opts: ["I've already ate lunch.", "I've already eat lunch.", "I've already eated lunch."], ex: "have + V3: eaten." },
        { lv: 3, q: "Từ nào có đuôi -ed đọc KHÁC các từ còn lại?", a: "needed", opts: ["cleaned", "loved", "played"], ex: "needed /ɪd/; cleaned, loved, played đều /d/." },
        { lv: 3, q: "Our flight was ___ because of the storm. (Anh Mỹ)", a: "canceled", opts: ["cancelled", "canceld", "cancaled"], ex: "Anh Mỹ: canceled (1 chữ l). Anh Anh: cancelled." },
        { lv: 3, q: "She has ___ (become) a really good cook.", a: "become", opts: [], ex: "become – became – become; has + V3 = become." }
      ],
      speak: [
        { lv: 1, en: "I worked late yesterday.", vi: "Hôm qua mình làm muộn. (worked /t/)" },
        { lv: 1, en: "She studied all night.", vi: "Cô ấy học cả đêm. (studied /d/)" },
        { lv: 1, en: "We played football after school.", vi: "Tụi mình đá bóng sau giờ học. (played /d/)" },
        { lv: 1, en: "He stopped and waited.", vi: "Anh ấy dừng lại và chờ. (stopped /t/, waited /ɪd/)" },
        { lv: 3, en: "I wanted to call you, but I needed to finish my work first.", vi: "Mình muốn gọi bạn nhưng phải làm xong việc trước." },
        { lv: 3, en: "We cleaned the house, cooked dinner and watched a movie.", vi: "Tụi mình dọn nhà, nấu bữa tối rồi xem phim." },
        { lv: 3, en: "I've already eaten, but thanks for asking.", vi: "Mình ăn rồi, nhưng cảm ơn đã hỏi nhé." },
        { lv: 3, en: "She preferred to stay home, so we canceled our plans.", vi: "Cô ấy thích ở nhà hơn nên tụi mình huỷ kế hoạch." },
        { lv: 3, en: "He laughed so hard that he dropped his phone.", vi: "Anh ấy cười nhiều đến nỗi làm rơi điện thoại." },
        { lv: 3, en: "I thought you had forgotten, but you came anyway.", vi: "Mình tưởng bạn quên rồi, vậy mà bạn vẫn đến." }
      ]
    },
    {
      id: "np04",
      date: "2026-11-12",
      title: "NP04 - Quá khứ tiếp diễn và Quá khứ hoàn thành",
      level: "B1",
      grammar: {
        t: "NP04 - Quá khứ tiếp diễn và Quá khứ hoàn thành",
        c: [
          { t: "1. PAST CONTINUOUS (Quá khứ tiếp diễn)", c: [
            { t: "1.1. Công thức", c: ["(+) S + was/were + V-ing", "(-) S + was/were + not + V-ing", "(?) Was/Were + S + V-ing?"] },
            { t: "1.2. Cách dùng", c: ["Đang diễn ra tại một thời điểm trong quá khứ", "Hành động đang diễn ra thì hành động khác xen vào", "Hai hành động đang diễn ra song song"] },
            { t: "1.3. Dấu hiệu", c: ["Thời gian cụ thể trong quá khứ (at 8 p.m. yesterday)", "At that time", "While", "Then"] },
            { t: "1.4. Ví dụ", c: ["I was studying at 8 p.m. yesterday.", "I was sleeping when she called.", "My mom was cooking while my dad was watching TV."] }
          ]},
          { t: "2. PAST PERFECT (Quá khứ hoàn thành)", c: [
            { t: "2.1. Công thức", c: ["(+) S + had + V3/ed", "(-) S + had not (hadn't) + V3/ed", "(?) Had + S + V3/ed?"] },
            { t: "2.2. Cách dùng", c: ["Hành động xảy ra trước một mốc quá khứ", "Hành động hoàn thành trước hành động khác", "Giải thích nguyên nhân của tình huống trong quá khứ"] },
            { t: "2.3. Dấu hiệu", c: ["before", "after", "by the time", "already"] },
            { t: "2.4. Ví dụ", c: ["I had finished dinner before 8 p.m. yesterday.", "I had prepared all the knowledge by the time the teacher handed out the papers.", "I couldn't get in because I had lost my keys."] }
          ]},
          { t: "3. MỐI QUAN HỆ", c: [
            "Past Continuous: nhấn mạnh quá trình đang diễn ra",
            "Past Perfect: nhấn mạnh xảy ra trước một mốc quá khứ",
            { t: "Thay đổi thì → Ý nghĩa về thời gian khác nhau", c: [
              "When I arrived, she was eating. (cô ấy đang ăn)",
              "When I arrived, she had eaten. (cô ấy đã ăn xong trước đó)"
            ]}
          ]},
          { t: "4. SO SÁNH VỚI PAST SIMPLE", c: [
            "Past Simple: S + V2/ed → đã xảy ra",
            "Past Continuous: S + was/were + V-ing → đang diễn ra lúc đó",
            "Past Perfect: S + had + V3/ed → đã xảy ra trước đó"
          ]},
          { t: "5. LƯU Ý", c: [
            { t: "When / while không tự động quyết định thì", c: ["When she called, I was sleeping. (đang ngủ thì cô ấy gọi)", "When she called, I answered. (cô ấy gọi rồi mình mới nghe)"] },
            { t: "Before / after không bắt buộc dùng Past Perfect", c: ["I had dinner before I went out. (before đã cho biết thứ tự, dùng Past Simple vẫn đúng)"] },
            "Thứ tự sự việc phụ thuộc ngữ cảnh"
          ]}
        ]
      },
      quiz: [
        { lv: 1, q: "I ___ TV at 8 p.m. yesterday.", a: "was watching", opts: ["watched", "am watching", "had watched"], ex: "Đang diễn ra tại thời điểm cụ thể trong quá khứ → Quá khứ tiếp diễn." },
        { lv: 1, q: "They ___ football when it started to rain.", a: "were playing", opts: ["was playing", "played", "are playing"], ex: "Đang diễn ra thì việc khác xen vào; they → were." },
        { lv: 1, q: "___ you sleeping when I called?", a: "Were", opts: ["Was", "Did", "Had"], ex: "Câu hỏi Quá khứ tiếp diễn: Were + you + V-ing?" },
        { lv: 1, q: "She ___ dinner before I arrived.", a: "had cooked", opts: ["has cooked", "was cook", "cooks"], ex: "Xảy ra trước một hành động khác trong quá khứ → had + V3." },
        { lv: 1, q: "By the time we got there, the movie ___.", a: "had started", opts: ["started already", "has started", "was start"], ex: "by the time + quá khứ → Quá khứ hoàn thành." },
        { lv: 1, q: "Công thức Quá khứ hoàn thành là ___", a: "S + had + V3/ed", opts: ["S + was/were + V-ing", "S + have/has + V3/ed", "S + V2/ed"], ex: "Past Perfect: had + V3." },
        { lv: 1, q: "Từ nào là dấu hiệu của Quá khứ tiếp diễn?", a: "while", opts: ["already", "by the time", "before"], ex: "while = trong khi (đang)…" },
        { lv: 1, q: "I ___ (not / sleep) when you called. I was reading.", a: "wasn't sleeping/was not sleeping", opts: [], ex: "I + wasn't + V-ing." },
        { lv: 1, q: "He ___ (already / leave) when I arrived.", a: "had already left", opts: [], ex: "already + xảy ra trước → had already left." },
        { lv: 1, q: "While I ___ a shower, the doorbell rang.", a: "was taking", opts: ["took", "had taken", "am taking"], ex: "while + hành động đang diễn ra → was taking." },

        { lv: 2, q: "\"When I arrived, she was eating.\" nghĩa là ___", a: "Lúc mình đến, cô ấy đang ăn", opts: ["Cô ấy ăn xong trước khi mình đến", "Cô ấy ăn sau khi mình đến", "Cô ấy sẽ ăn"], ex: "was eating = đang ăn vào lúc đó." },
        { lv: 2, q: "\"When I arrived, she had eaten.\" nghĩa là ___", a: "Cô ấy đã ăn xong trước khi mình đến", opts: ["Lúc mình đến cô ấy đang ăn", "Cô ấy ăn sau khi mình đến", "Cô ấy chưa ăn"], ex: "had eaten = đã xong trước mốc 'when I arrived'." },
        { lv: 2, q: "My mom ___ while my dad ___ the dishes.", a: "was cooking / was washing", opts: ["cooked / was washing", "was cooking / had washed", "had cooked / washed"], ex: "Hai hành động song song → cả hai dùng Quá khứ tiếp diễn." },
        { lv: 2, q: "I couldn't get in because I ___ my keys.", a: "had lost", opts: ["was losing", "have lost", "lose"], ex: "Giải thích nguyên nhân trong quá khứ → Quá khứ hoàn thành." },
        { lv: 2, q: "At 10 p.m. last night, we ___ for the exam.", a: "were studying", opts: ["had studied", "studied", "are studying"], ex: "Thời điểm cụ thể (at 10 p.m. last night) → đang làm → Quá khứ tiếp diễn." },

        { lv: 3, q: "A: Why were you so tired yesterday? — B: I ___ well the night before.", a: "hadn't slept", opts: ["wasn't sleeping", "haven't slept", "didn't sleeping"], ex: "Nguyên nhân xảy ra trước 'yesterday' → hadn't slept." },
        { lv: 3, q: "Chọn câu ĐÚNG:", a: "I was walking home when I saw an accident.", opts: ["I walked home when I was seeing an accident.", "I had walked home when I was seeing an accident.", "I was walk home when I saw an accident."], ex: "Đang đi (was walking) thì nhìn thấy (saw) xen vào." },
        { lv: 3, q: "A: Did you catch the bus? — B: No, it ___ when I got to the stop.", a: "had already left", opts: ["was already leaving", "already leaves", "has already left"], ex: "Xe đi trước khi mình đến → had already left." },
        { lv: 3, q: "After she ___ her homework, she went out with friends.", a: "finished/had finished", opts: ["was finishing", "has finished", "finishes"], ex: "After đã cho biết thứ tự → finished hoặc had finished đều đúng." },
        { lv: 3, q: "A: What were you doing when the lights went out? — B: I ___ a shower.", a: "was taking", opts: ["took", "had taken", "have taken"], ex: "Đang làm gì khi việc khác xen vào → Quá khứ tiếp diễn." }
      ],
      speak: [
        { lv: 1, en: "I was studying at eight last night.", vi: "8 giờ tối qua mình đang học bài." },
        { lv: 1, en: "She was sleeping when I called.", vi: "Lúc mình gọi thì cô ấy đang ngủ." },
        { lv: 1, en: "We had finished dinner before eight.", vi: "Tụi mình ăn tối xong trước 8 giờ." },
        { lv: 1, en: "They were playing football in the rain.", vi: "Họ đang đá bóng dưới mưa." },
        { lv: 3, en: "I was walking home when I saw an old friend from high school.", vi: "Mình đang đi bộ về nhà thì gặp một người bạn cũ hồi cấp 3." },
        { lv: 3, en: "By the time we got to the cinema, the movie had already started.", vi: "Lúc tụi mình tới rạp thì phim đã chiếu rồi." },
        { lv: 3, en: "While my mom was cooking, my dad was watching the news.", vi: "Trong lúc mẹ nấu ăn thì bố đang xem thời sự." },
        { lv: 3, en: "I couldn't get in because I had left my keys at the office.", vi: "Mình không vào nhà được vì để quên chìa khoá ở văn phòng." },
        { lv: 3, en: "When I arrived, everyone had already eaten, so I ordered a pizza.", vi: "Lúc mình đến thì mọi người ăn xong rồi, nên mình gọi pizza." },
        { lv: 3, en: "What were you doing at ten o'clock last night?", vi: "10 giờ tối qua bạn đang làm gì?" }
      ]
    },
    {
      id: "np05",
      date: "2026-11-16",
      title: "NP05 - Các cách nói tương lai (will, going to, hiện tại tiếp diễn)",
      level: "B1",
      grammar: {
        t: "NP05 - Các cách nói tương lai",
        c: [
          { t: "1. WILL (Sẽ)", c: [
            { t: "1.1. Công thức", c: ["(+) S + will + V", "(-) S + will not (won't) + V", "(?) Will + S + V?"] },
            { t: "1.2. Cách dùng", c: ["Quyết định tức thời, ngay tại lúc nói", "Lời hứa, lời đề nghị, lời đe dọa", "Dự đoán dựa trên ý kiến cá nhân, không có bằng chứng rõ ràng"] },
            { t: "1.3. Ví dụ", c: [
              "I'm thirsty. I'll get some water. (Mình khát quá. Để mình đi lấy nước.)",
              "I won't tell anyone. I promise. (Mình sẽ không nói với ai. Mình hứa.)",
              "I think she will pass the exam. (Mình nghĩ cô ấy sẽ đậu kỳ thi.)"
            ]},
            { t: "1.4. Dấu hiệu nhận biết", c: ["I think / I believe / I guess / I'm sure + will", "probably, perhaps, maybe, tomorrow, next week…"] },
            { t: "Fact", c: [
              { t: "Báo giá", c: ["That will be (số tiền)", "That'll be 50,000 dong, please. (Của bạn hết 50 nghìn ạ.)"] }
            ]}
          ]},
          { t: "2. BE GOING TO (Sắp / Dự định sẽ)", c: [
            { t: "2.1. Công thức", c: ["(+) S + am/is/are + going to + V", "(-) S + am/is/are + not + going to + V", "(?) Am/Is/Are + S + going to + V?"] },
            { t: "2.2. Cách dùng", c: ["Kế hoạch, dự định đã có từ trước lúc nói", "Dự đoán dựa trên bằng chứng ở hiện tại"] },
            { t: "2.3. Ví dụ", c: [
              "I'm going to visit my grandparents this weekend. (Cuối tuần này mình định về thăm ông bà.)",
              "Look at those black clouds! It's going to rain. (Nhìn mây đen kia kìa! Trời sắp mưa rồi.)"
            ]},
            { t: "2.4. Dấu hiệu nhận biết", c: ["Có bằng chứng nhìn thấy được: Look!, Watch out!…", "Có kế hoạch từ trước: this weekend, next month, tonight…"] },
            { t: "Fact", c: [
              { t: "Dạng quá khứ: was/were going to = định làm mà không làm được", c: [
                "I was going to call you, but I forgot. (Mình định gọi bạn mà quên mất.)",
                "We were going to go out, but it rained. (Tụi mình định đi chơi nhưng trời mưa.)"
              ]}
            ]}
          ]},
          { t: "3. HIỆN TẠI TIẾP DIỄN chỉ tương lai", c: [
            { t: "3.1. Công thức", c: ["(+) S + am/is/are + V-ing", "(-) S + am/is/are + not + V-ing", "(?) Am/Is/Are + S + V-ing?"] },
            { t: "3.2. Cách dùng", c: ["Lịch hẹn đã sắp xếp chắc chắn (có thời gian, địa điểm, người cụ thể)", "Thường dùng với: hẹn gặp, đặt vé, đặt bàn, họp, đi du lịch"] },
            { t: "3.3. Ví dụ", c: [
              "I'm meeting my client at 3 p.m. tomorrow. (Mai 3 giờ chiều mình gặp khách hàng.)",
              "We're flying to Da Nang on Friday. (Thứ Sáu tụi mình bay ra Đà Nẵng.)",
              "Are you doing anything tonight? (Tối nay bạn có làm gì không?)"
            ]},
            { t: "3.4. Dấu hiệu nhận biết", c: ["Có mốc thời gian tương lai cụ thể: tomorrow, at 3 p.m., on Friday, next week…", "Nếu không có mốc thời gian tương lai, câu mang nghĩa đang làm ở hiện tại"] },
            { t: "Fact", c: [
              { t: "Mẹo nhớ: giống tiếng Việt", c: [
                "Tiếng Việt: \"Mai mình gặp khách.\" (không cần chữ \"sẽ\")",
                "Tiếng Anh: I'm meeting a client tomorrow. (không cần \"will\")"
              ]}
            ]}
          ]},
          { t: "4. PHÂN BIỆT WILL vs GOING TO", c: [
            { t: "4.1. Bảng so sánh", c: [
              "WILL: quyết định ngay lúc nói, chưa có kế hoạch trước",
              "GOING TO: đã có kế hoạch, dự định từ trước lúc nói",
              "WILL: dự đoán theo ý kiến, cảm nhận (I think…)",
              "GOING TO: dự đoán theo bằng chứng đang thấy (Look!…)",
              "WILL: lời hứa, đề nghị giúp đỡ",
              "GOING TO: việc sắp xảy ra, gần như chắc chắn"
            ]},
            { t: "4.2. So sánh qua ví dụ", c: [
              "Quyết định tức thời: \"The phone is ringing.\" – \"I'll answer it.\" (\"Điện thoại reo kìa.\" – \"Để mình nghe.\")",
              "Đã có kế hoạch: \"I'm going to study abroad next year.\" (Năm sau mình định đi du học.)",
              "Ý kiến cá nhân: I think it will be a great film. (Mình nghĩ đó sẽ là bộ phim hay.)",
              "Có bằng chứng: He's running very fast. He's going to win. (Anh ấy đang chạy rất nhanh. Anh ấy sắp thắng rồi.)"
            ]}
          ]}
        ]
      },
      quiz: [
        { lv: 1, q: "I'm thirsty. I ___ get some water.", a: "will", opts: ["am going to", "am", "going"], ex: "Quyết định tức thời ngay lúc nói → will." },
        { lv: 1, q: "Look at those clouds! It ___ rain.", a: "is going to", opts: ["will", "rains", "is raining to"], ex: "Dự đoán có bằng chứng (mây đen) → going to." },
        { lv: 1, q: "I ___ visit my grandparents this weekend. I bought the tickets last week.", a: "am going to", opts: ["will", "visited", "going to"], ex: "Kế hoạch có từ trước → be going to." },
        { lv: 1, q: "I'm ___ my client at 3 p.m. tomorrow.", a: "meeting", opts: ["meet", "met", "going meet"], ex: "Lịch hẹn chắc chắn → hiện tại tiếp diễn: am meeting." },
        { lv: 1, q: "I promise I ___ tell anyone.", a: "won't", opts: ["am not going", "don't", "am not"], ex: "Lời hứa → will / won't." },
        { lv: 1, q: "___ you doing anything tonight?", a: "Are", opts: ["Will", "Do", "Is"], ex: "Hiện tại tiếp diễn: Are you doing…?" },
        { lv: 1, q: "I think she ___ pass the exam.", a: "will", opts: ["is going", "passes", "is passing"], ex: "I think + will (dự đoán theo ý kiến)." },
        { lv: 1, q: "The phone is ringing. — I ___ (answer) it!", a: "will answer/'ll answer", opts: [], ex: "Quyết định ngay lúc nói → I'll answer it." },
        { lv: 1, q: "We ___ (fly) to Da Nang on Friday. The tickets are booked.", a: "are flying/'re flying/are going to fly", opts: [], ex: "Đã đặt vé (lịch chắc chắn) → are flying (going to cũng được)." },
        { lv: 1, q: "Lời hứa thường dùng ___", a: "will", opts: ["be going to", "hiện tại tiếp diễn", "quá khứ đơn"], ex: "Lời hứa, đề nghị → will." },

        { lv: 2, q: "Nhân viên thu ngân: \"That ___ 120,000 dong, please.\"", a: "will be", opts: ["is going to be", "is being", "was"], ex: "Báo giá: That will be + số tiền." },
        { lv: 2, q: "I ___ call you, but I forgot.", a: "was going to", opts: ["will", "am going to", "was calling"], ex: "was going to = định làm mà không làm được." },
        { lv: 2, q: "He's running very fast. He ___ win the race.", a: "is going to", opts: ["will", "wins", "won"], ex: "Bằng chứng đang thấy → going to." },
        { lv: 2, q: "A: We've run out of milk. — B: Oh, I ___ buy some on my way home.", a: "will", opts: ["am going to", "am buying", "bought"], ex: "\"Oh\" → vừa mới quyết định → will." },
        { lv: 2, q: "Câu nào dùng hiện tại tiếp diễn để nói về TƯƠNG LAI?", a: "I'm having dinner with Lan tomorrow.", opts: ["I'm having dinner now.", "I have dinner at 7 every day.", "I had dinner with Lan."], ex: "Có mốc tương lai (tomorrow) → nghĩa tương lai." },

        { lv: 3, q: "A: Why did you buy so much flour? — B: I ___ bake a cake for Mom's birthday.", a: "am going to", opts: ["will", "bake", "baked"], ex: "Đã có kế hoạch từ trước (đã mua bột) → going to." },
        { lv: 3, q: "Chọn câu ĐÚNG:", a: "We're meeting at the cafe at 7 tomorrow.", opts: ["We will meeting at the cafe at 7 tomorrow.", "We're going meet at the cafe at 7 tomorrow.", "We meeting at the cafe at 7 tomorrow."], ex: "Lịch hẹn: are meeting. will + V0; going to + V0." },
        { lv: 3, q: "We ___ go out, but it rained.", a: "were going to", opts: ["are going to", "will", "are going"], ex: "Định đi nhưng không đi được → were going to." },
        { lv: 3, q: "A: Are you free on Saturday? — B: Sorry, I ___ to my cousin's wedding.", a: "'m going", opts: ["'ll go", "go", "went"], ex: "Việc đã sắp xếp → I'm going (hiện tại tiếp diễn)." },
        { lv: 3, q: "Sếp: \"Can someone help me move these boxes?\" — Bạn: \"___\"", a: "I'll help you.", opts: ["I'm going to help you.", "I help you.", "I'm helping you yesterday."], ex: "Đề nghị giúp đỡ ngay lúc nói → I'll help you." }
      ],
      speak: [
        { lv: 1, en: "I'll get some water.", vi: "Để mình đi lấy nước." },
        { lv: 1, en: "It's going to rain.", vi: "Trời sắp mưa rồi." },
        { lv: 1, en: "I'm meeting my friend tomorrow.", vi: "Mai mình gặp bạn." },
        { lv: 1, en: "I won't tell anyone.", vi: "Mình sẽ không nói với ai." },
        { lv: 3, en: "I was going to call you last night, but I fell asleep.", vi: "Tối qua mình định gọi bạn mà ngủ quên mất." },
        { lv: 3, en: "We're flying to Da Nang on Friday, so I'm going to pack tonight.", vi: "Thứ Sáu tụi mình bay ra Đà Nẵng nên tối nay mình sẽ soạn đồ." },
        { lv: 3, en: "Don't worry, I'll help you move the boxes this weekend.", vi: "Đừng lo, cuối tuần này mình sẽ giúp bạn chuyển mấy thùng đồ." },
        { lv: 3, en: "Look at the traffic! We're going to be late for the meeting.", vi: "Nhìn kẹt xe kìa! Tụi mình sắp trễ họp rồi." },
        { lv: 3, en: "Are you doing anything tonight? We're having a small party.", vi: "Tối nay bạn có làm gì không? Tụi mình tổ chức tiệc nhỏ." },
        { lv: 3, en: "That'll be one hundred and twenty thousand dong, please.", vi: "Của bạn hết một trăm hai mươi nghìn ạ." }
      ]
    },
    {
      "id": "np07",
      "date": "2026-11-23",
      "title": "NP07 - Mạo từ (a / an / the / không mạo từ)",
      "level": "B1",
      "grammar": {
        "t": "NP07 - Mạo từ (a / an / the / không mạo từ)",
        "c": [
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "Mạo từ là gì?",
                "c": [
                  "Từ đứng trước danh từ để cho biết danh từ đó là chung chung hay đã xác định",
                  {
                    "t": "Hiểu đơn giản",
                    "c": [
                      "Tiếng Việt không bắt buộc, tiếng Anh thì **BẮT BUỘC** phải chọn 1 trong 3 -> a / an, the hoặc không có gì (Ø)"
                    ]
                  }
                ]
              },
              {
                "t": "3 lựa chọn",
                "c": [
                  {
                    "t": "A / AN",
                    "c": [
                      "Một cái bất kỳ, người nghe chưa biết là cái nào"
                    ]
                  },
                  {
                    "t": "THE",
                    "c": [
                      "Cái cụ thể, người nói và người nghe đều biết là cái nào"
                    ]
                  },
                  {
                    "t": "Ø (không mạo từ)",
                    "c": [
                      "Danh từ số nhiều hoặc không đếm được, nói chung chung"
                    ]
                  }
                ]
              },
              {
                "t": "Cách chọn nhanh: hỏi 3 câu",
                "c": [
                  "Câu 1: Danh từ đếm được hay không đếm được?",
                  "Câu 2: Nếu đếm được thì số ít hay số nhiều?",
                  "Câu 3: Người nghe đã biết chính xác cái nào chưa?",
                  {
                    "t": "Kết luận",
                    "c": [
                      "Đếm được + số ít + chưa biết -> **a / an**",
                      "Đã biết cái nào (bất kể loại danh từ) -> **the**",
                      "Số nhiều / không đếm được + nói chung -> **Ø**"
                    ]
                  }
                ]
              },
              {
                "t": "Ví dụ",
                "c": [
                  "I have a dog.",
                  "The dog is very cute.",
                  "Dogs are very cute."
                ]
              }
            ]
          },
          {
            "t": "1. A / AN (Một)",
            "c": [
              {
                "t": "1.1. Công thức",
                "c": [
                  "a / an + danh từ đếm được **SỐ ÍT**"
                ]
              },
              {
                "t": "1.2. Cách dùng",
                "c": [
                  "Nhắc đến một người / vật bất kỳ, lần đầu tiên xuất hiện trong câu chuyện",
                  "Nói về nghề nghiệp, danh tính, loại",
                  "Nói về tần suất: once a week, twice a month (mỗi)"
                ]
              },
              {
                "t": "1.3. A hay AN? Nhìn vào ÂM, không phải CHỮ",
                "c": [
                  {
                    "t": "an + **phát âm** nguyên âm (/ɑː/, /æ/, /e/, /ɪ/, /ɒ/, /ʌ/, /ʊ/...)",
                    "c": [
                      "Ví dụ: an apple, an egg, an umbrella, an orange",
                      "an hour, an honest man (chữ h câm -> âm đầu là nguyên âm)",
                      "an MBA, an SMS (đọc từng chữ cái: /em/, /es/ -> âm đầu là nguyên âm)"
                    ]
                  },
                  {
                    "t": "a + **phát âm** phụ âm",
                    "c": [
                      "Ví dụ: a book, a dog, a table",
                      "a university, a user, a European (chữ u, eu đọc là /j/)",
                      "a one-day trip (chữ o đọc là /w/)"
                    ]
                  },
                  {
                    "t": "Ghi nhớ",
                    "c": [
                      "An -> hour, honest, honour, heir",
                      "A -> university, unit, uniform, useful, one, European"
                    ]
                  }
                ]
              },
              {
                "t": "1.4. Ví dụ",
                "c": [
                  "I have a dog.",
                  "She is an engineer.",
                  "He waited for an hour.",
                  "Henry goes to the cinema twice a month."
                ]
              },
              {
                "t": "1.5. Dấu hiệu nhận biết",
                "c": [
                  "Ngay sau là danh từ đếm được số ít, chưa xác định",
                  "Đi với: What a..., such a..., once a..., a lot of, a few",
                  "**KHÔNG** đi với danh từ số nhiều và danh từ không đếm được"
                ]
              },
              {
                "t": "Ghi chú",
                "c": [
                  {
                    "t": "Khi có tính từ chen giữa, a / an do từ NGAY SAU nó quyết định",
                    "c": [
                      "a job -> an easy job",
                      "an old man -> a very old man",
                      "a car -> an expensive car"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "2. THE (Cái đã xác định)",
            "c": [
              {
                "t": "2.1. Công thức",
                "c": [
                  "the + danh từ (số ít, số nhiều, không đếm được)"
                ]
              },
              {
                "t": "2.2. Cách dùng",
                "c": [
                  {
                    "t": "Đã nhắc đến ở trước (nhắc lần 2)",
                    "c": [
                      "I saw a cat. The cat was black."
                    ]
                  },
                  {
                    "t": "Người nói và người nghe cùng biết là cái nào (nhờ ngữ cảnh)",
                    "c": [
                      "Close the door, please.",
                      "Where is the bathroom?"
                    ]
                  },
                  {
                    "t": "Duy nhất trên đời hoặc trong phạm vi hiểu biết chung",
                    "c": [
                      "the sun, the moon, the earth, the sky, the world, the internet",
                      "The sun rises in the east."
                    ]
                  },
                  {
                    "t": "Có cụm bổ nghĩa phía sau để chỉ rõ là cái nào",
                    "c": [
                      "The book on the table is mine.",
                      "The girl who called me is my sister."
                    ]
                  },
                  {
                    "t": "So sánh nhất, số thứ tự, only / same",
                    "c": [
                      "the best, the most beautiful, the tallest",
                      "the first, the second, the last",
                      "the only one, the same size"
                    ]
                  },
                  {
                    "t": "Một số nhóm cố định",
                    "c": [
                      "Sông, biển, đại dương, dãy núi, quần đảo: the Mekong, the Pacific, the Alps",
                      "Quốc gia có tên dạng số nhiều hoặc viết tắt: the Philippines, the Netherlands, the USA, the UK",
                      "Nhạc cụ: play the piano, play the guitar",
                      "the + tính từ = nhóm người: the rich, the poor, the elderly"
                    ]
                  }
                ]
              },
              {
                "t": "2.3. Phát âm của THE",
                "c": [
                  "Trước âm phụ âm -> /ðə/: the book, the city",
                  "Trước âm nguyên âm -> /ðiː/: the apple, the hour",
                  "Giống quy tắc a / an: nhìn vào **ÂM**, không phải** CHỮ**"
                ]
              },
              {
                "t": "2.4. Dấu hiệu nhận biết",
                "c": [
                  "Có of / who / which / that / on the table... xác định rõ ở phía sau",
                  "Có best / first / only / same",
                  "Danh từ đã được nhắc ở câu trước"
                ]
              },
              {
                "t": "2.5. Ví dụ",
                "c": [
                  "The moon is very bright tonight.",
                  "The weather is nice today.",
                  "Can you pass me the salt?"
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "Tên riêng + the = cả gia đình / nhóm",
                    "c": [
                      "The Smiths are my neighbours. (Nhà Smith là hàng xóm của mình.)"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "3. KHÔNG MẠO TỪ (Ø)",
            "c": [
              {
                "t": "3.1. Công thức",
                "c": [
                  "Ø + danh từ (không có a / an / the)"
                ]
              },
              {
                "t": "3.2. Cách dùng",
                "c": [
                  {
                    "t": "Danh từ số nhiều đếm được, nói chung",
                    "c": [
                      "Dogs are loyal."
                    ]
                  },
                  {
                    "t": "Danh từ không đếm được, nói chung",
                    "c": [
                      "Water is essential for life.",
                      "Ví dụ: information, advice, music, love, rice, money"
                    ]
                  },
                  {
                    "t": "Tên riêng người, thành phố, hầu hết quốc gia",
                    "c": [
                      "Hanoi, Vietnam, Japan, Mr. Brown"
                    ]
                  },
                  {
                    "t": "Bữa ăn, môn học, môn thể thao, ngôn ngữ",
                    "c": [
                      "Ví dụ: have breakfast, have lunch, have dinner",
                      "Ví dụ: study math, play football, speak English"
                    ]
                  },
                  {
                    "t": "Phương tiện đi lại với by",
                    "c": [
                      "Ví dụ: by bus, by car, by plane, on foot"
                    ]
                  },
                  {
                    "t": "Nơi chốn dùng đúng mục đích của nó",
                    "c": [
                      "Ví dụ: go to school, go to work, go to bed, be at home",
                      "He goes to school every day."
                    ]
                  },
                  {
                    "t": "Thứ, tháng, mùa",
                    "c": [
                      "Ví dụ: on Monday, in July, in summer"
                    ]
                  }
                ]
              },
              {
                "t": "3.3. Dấu hiệu nhận biết",
                "c": [
                  "Danh từ số nhiều hoặc không đếm được, và nói chung chung",
                  "Đã có my / your / this / that / some / any đứng trước thì **KHÔNG** thêm mạo từ"
                ]
              },
              {
                "t": "3.4. Ví dụ",
                "c": [
                  "I like music.",
                  "Children need love.",
                  "We usually have breakfast at 7 a.m."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "Cùng một nơi chốn, đổi mục đích thì đổi mạo từ",
                    "c": [
                      "He goes to school every day. (đi học -> mục đích học)",
                      "He goes to the school to meet the teacher. (đến ngôi trường đó để gặp thầy -> chỉ là địa điểm)"
                    ]
                  },
                  {
                    "t": "Có ngoại lệ",
                    "c": [
                      "Anh - Anh: in hospital",
                      "Anh - Mỹ: in the hospital"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "4. PHÂN BIỆT CHUNG CHUNG VS CỤ THỂ",
            "c": [
              {
                "t": "4.1. Bảng so sánh",
                "c": [
                  "Ø: nói chung chung, cả một loại",
                  "THE: nói về cái cụ thể, người nghe biết là cái nào",
                  "A / AN: nói về một cái bất kỳ trong loại đó"
                ]
              },
              {
                "t": "4.2. So sánh qua ví dụ",
                "c": [
                  "Dogs are friendly. (Chó nói chung thì thân thiện.)",
                  "The dogs next door are friendly. (Mấy con chó nhà bên thì thân thiện.)",
                  "Water is important. (Nước nói chung rất quan trọng.)",
                  "The water in this glass is cold. (Nước trong ly này lạnh.)",
                  "I like music. (Mình thích âm nhạc nói chung.)",
                  "I like the music in this film. (Mình thích nhạc trong bộ phim này.)",
                  "I need a pen. (Mình cần một cây bút nào đó cũng được.)",
                  "I need the pen on your desk. (Mình cần đúng cây bút trên bàn bạn.)"
                ]
              }
            ]
          },
          {
            "t": "5. Một mối quan hệ đặc biệt: A / AN → THE",
            "c": [
              {
                "t": "Lần đầu nhắc tới, ta dùng a / an. Từ lần thứ hai (đã biết là cái nào), chuyển sang the.",
                "c": [
                  {
                    "t": "VD1:",
                    "c": [
                      "A: I bought a new phone yesterday.",
                      "B: Really? What colour is the phone?",
                      "A: The phone is black."
                    ]
                  },
                  {
                    "t": "VD 2",
                    "c": [
                      "I got in a taxi. The driver was very friendly."
                    ]
                  }
                ]
              },
              {
                "t": "Giải thích",
                "c": [
                  "a new phone -> Người nghe chưa biết, lần đầu giới thiệu.",
                  "the phone -> Người nghe đã biết đang nói tới cái nào.",
                  "the driver -> Chưa nhắc trước đó, nhưng đã có taxi thì chắc chắn có tài xế -> người nghe tự hiểu được."
                ]
              }
            ]
          },
          {
            "t": "6. Cụm từ hay dùng",
            "c": [
              {
                "t": "What + a / an + (adj) + N số ít! -> Cảm thán",
                "c": [
                  "What a beautiful day! (Hôm nay đẹp trời quá!)",
                  "Danh từ không đếm được / số nhiều thì bỏ a: What beautiful weather!"
                ]
              },
              {
                "t": "such + a / an + adj + N -> Nêu lên cảm nghĩ",
                "c": [
                  "It was such a good film.",
                  "It was such a stupid idea that nobody agreed with it."
                ]
              },
              "Ví dụ: half an hour, a lot of, a few, a couple of",
              {
                "t": "Thời gian trong ngày",
                "c": [
                  "in the morning / in the afternoon / in the evening",
                  "at night (không có the)"
                ]
              },
              {
                "t": "Đi tới những nơi quen thuộc hằng ngày",
                "c": [
                  "Ví dụ: go to the cinema, go to the bank, go to the doctor"
                ]
              },
              {
                "t": "Tần suất: once / twice + a + week / month / year",
                "c": [
                  "Spring comes once a year. (Mùa xuân tới mỗi năm 1 lần.)"
                ]
              }
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "I have ___ dog. His name is Mực.",
          "a": "a",
          "opts": [
            "an",
            "the",
            "Ø (không dùng)"
          ],
          "ex": "Lần đầu nhắc đến, danh từ đếm được số ít → a dog."
        },
        {
          "lv": 1,
          "q": "She is ___ engineer.",
          "a": "an",
          "opts": [
            "a",
            "the",
            "Ø (không dùng)"
          ],
          "ex": "Nghề nghiệp cần a/an; engineer bắt đầu bằng âm nguyên âm /e/ → an."
        },
        {
          "lv": 1,
          "q": "We waited for ___ hour at the bus stop.",
          "a": "an",
          "opts": [
            "a",
            "the",
            "Ø (không dùng)"
          ],
          "ex": "Chữ h trong hour câm, âm đầu là nguyên âm → an hour."
        },
        {
          "lv": 1,
          "q": "My brother studies at ___ university in Da Nang.",
          "a": "a",
          "opts": [
            "an",
            "the",
            "Ø (không dùng)"
          ],
          "ex": "university đọc /juː/ → âm đầu là phụ âm → a university."
        },
        {
          "lv": 1,
          "q": "___ moon is very bright tonight.",
          "a": "The",
          "opts": [
            "A",
            "An",
            "Ø (không dùng)"
          ],
          "ex": "Mặt trăng là duy nhất → the moon."
        },
        {
          "lv": 1,
          "q": "Can you pass me ___ salt, please?",
          "a": "the",
          "opts": [
            "a",
            "an",
            "Ø (không dùng)"
          ],
          "ex": "Lọ muối trên bàn, cả hai cùng biết là cái nào → the salt."
        },
        {
          "lv": 1,
          "q": "I like ___ music, especially pop.",
          "a": "Ø (không dùng)",
          "opts": [
            "a",
            "the",
            "an"
          ],
          "ex": "Âm nhạc nói chung, không đếm được → không mạo từ: I like music."
        },
        {
          "lv": 1,
          "q": "We usually have ___ breakfast at 7 a.m.",
          "a": "Ø (không dùng)",
          "opts": [
            "a",
            "the",
            "an"
          ],
          "ex": "Bữa ăn nói chung → have breakfast (không mạo từ)."
        },
        {
          "lv": 1,
          "q": "I go to work by ___ bus.",
          "a": "Ø (không dùng)",
          "opts": [
            "a",
            "the",
            "an"
          ],
          "ex": "by + phương tiện → không mạo từ: by bus, by car."
        },
        {
          "lv": 1,
          "q": "My sister can play ___ guitar very well.",
          "a": "the",
          "opts": [
            "a",
            "an",
            "Ø (không dùng)"
          ],
          "ex": "play + the + nhạc cụ: play the guitar."
        },
        {
          "lv": 2,
          "q": "I saw a cat in the garden. ___ cat was black.",
          "a": "The",
          "opts": [
            "A",
            "An",
            "Ø (không dùng)"
          ],
          "ex": "Nhắc lại lần 2, người nghe đã biết là con nào → the cat."
        },
        {
          "lv": 2,
          "q": "It was such ___ interesting film!",
          "a": "an",
          "opts": [
            "a",
            "the",
            "Ø (không dùng)"
          ],
          "ex": "such + a/an + tính từ + N; a/an do từ ngay sau quyết định: interesting → an."
        },
        {
          "lv": 2,
          "q": "What ___ beautiful weather today!",
          "a": "Ø (không dùng)",
          "opts": [
            "a",
            "the",
            "an"
          ],
          "ex": "weather không đếm được → What beautiful weather! (không có a)."
        },
        {
          "lv": 2,
          "q": "Fansipan is ___ highest mountain in Vietnam.",
          "a": "the",
          "opts": [
            "a",
            "an",
            "Ø (không dùng)"
          ],
          "ex": "So sánh nhất → the highest."
        },
        {
          "lv": 2,
          "q": "He wants to do ___ MBA in Singapore.",
          "a": "an",
          "opts": [
            "a",
            "the",
            "Ø (không dùng)"
          ],
          "ex": "MBA đọc từng chữ /em-biː-eɪ/, âm đầu là nguyên âm → an MBA."
        },
        {
          "lv": 3,
          "q": "A: Where's Minh? — B: He's in ___ bed. He isn't feeling well.",
          "a": "Ø (không dùng)",
          "opts": [
            "the",
            "a",
            "an"
          ],
          "ex": "in bed / go to bed (dùng đúng mục đích: ngủ, nghỉ) → không mạo từ."
        },
        {
          "lv": 3,
          "q": "A: I bought a new phone yesterday. — B: Nice! How much was ___ phone?",
          "a": "the",
          "opts": [
            "a",
            "an",
            "Ø (không dùng)"
          ],
          "ex": "Đã nhắc ở câu trước, cả hai biết là cái nào → the phone."
        },
        {
          "lv": 3,
          "q": "A: What do you do? — B: I'm ___ student at Hue University.",
          "a": "a",
          "opts": [
            "Ø (không dùng)",
            "the",
            "an"
          ],
          "ex": "Nghề nghiệp, danh tính bắt buộc có a/an: I'm a student (không nói I'm student)."
        },
        {
          "lv": 3,
          "q": "A: I'm buying a laptop. Can you give me ___ advice?",
          "a": "some",
          "opts": [
            "an",
            "a",
            "the"
          ],
          "ex": "advice không đếm được → không dùng a/an; nói some advice hoặc a piece of advice."
        },
        {
          "lv": 3,
          "q": "My grandma is in hospital, so we're going to ___ hospital to visit her.",
          "a": "the",
          "opts": [
            "Ø (không dùng)",
            "a",
            "an"
          ],
          "ex": "Người thân đến bệnh viện để thăm (chỉ là địa điểm, không phải để chữa bệnh) → the hospital."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "I'm a teacher at a small school in Hoi An.",
          "vi": "Mình là giáo viên ở một trường nhỏ ở Hội An."
        },
        {
          "lv": 1,
          "en": "Can you close the door, please?",
          "vi": "Bạn đóng cửa giúp mình nhé?"
        },
        {
          "lv": 1,
          "en": "I usually go to bed at eleven.",
          "vi": "Mình thường đi ngủ lúc 11 giờ."
        },
        {
          "lv": 1,
          "en": "What a beautiful day!",
          "vi": "Hôm nay đẹp trời quá!"
        },
        {
          "lv": 3,
          "en": "I bought a new bike last week, but the brakes are already broken.",
          "vi": "Tuần trước mình mua một chiếc xe đạp mới mà phanh đã hỏng rồi."
        },
        {
          "lv": 3,
          "en": "We took a taxi to the airport, and the driver was really friendly.",
          "vi": "Tụi mình đi taxi ra sân bay, bác tài rất thân thiện."
        },
        {
          "lv": 3,
          "en": "I don't drink coffee in the evening, or I can't sleep at night.",
          "vi": "Mình không uống cà phê vào buổi tối, không thì đêm mình không ngủ được."
        },
        {
          "lv": 3,
          "en": "Could you give me a piece of advice about learning English?",
          "vi": "Bạn cho mình một lời khuyên về việc học tiếng Anh được không?"
        },
        {
          "lv": 3,
          "en": "The noodle soup at that restaurant is the best in Da Nang.",
          "vi": "Món bún ở quán đó ngon nhất Đà Nẵng."
        },
        {
          "lv": 3,
          "en": "My uncle is in hospital, so we're going to the hospital to visit him tonight.",
          "vi": "Chú mình đang nằm viện nên tối nay cả nhà vào bệnh viện thăm chú."
        }
      ]
    },
    {
      "id": "np08",
      "date": "2026-11-26",
      "title": "NP08 - Danh từ đếm được / không đếm được",
      "level": "B1",
      "grammar": {
        "t": "NP08 - Danh từ đếm được / không đếm được",
        "c": [
          {
            "t": "Note",
            "c": [
              "Ôn lại toàn bộ bài này",
              {
                "t": "Lots of và a lot of",
                "c": [
                  {
                    "t": "Nghĩa giống nhau (nhiều), đều đi với danh từ đếm được số nhiều và danh từ không đếm được",
                    "c": [
                      "\"a lot of\": trung tính, dùng được cả nói và viết.",
                      "\"lots of\" : thân mật hơn, hay gặp khi nói"
                    ]
                  },
                  {
                    "t": "Động từ chia theo danh từ phía sau of",
                    "c": [
                      "A lot of students are late.",
                      "Lots of water is wasted."
                    ]
                  },
                  {
                    "t": "Chỉ \"a lot\" (bỏ of) mới dùng làm trạng từ hoặc đại từ",
                    "c": [
                      "I like it a lot",
                      "Thanks a lot."
                    ]
                  },
                  {
                    "t": "Lỗi hay gặp",
                    "c": [
                      "alot (SAI) -> a lot",
                      "a lots of (SAI) -> a lot of",
                      "a lot people (SAI) -> a lot of people"
                    ]
                  }
                ]
              },
              {
                "t": "Cách phân biệt đếm được và không đếm được",
                "c": [
                  "Thử \"two ___\": two books ✓ / two waters ✗",
                  "Thử \"a ___\": a book ✓ / a rice ✗ -> a bowl of rice",
                  "How many -> đếm được / How much -> không đếm được",
                  "Tách thành từng cái -> đếm được (bàn, người)",
                  "Một khối -> không đếm được (nước, cát, tiền)",
                  "Tên chung nhóm đồ vật -> không đếm được: furniture, luggage, equipment",
                  {
                    "t": "Từ dễ nhầm",
                    "c": [
                      "news, mathematics: đuôi -s nhưng số ít",
                      "people, police: số nhiều",
                      "advice, information, homework: không đếm được"
                    ]
                  },
                  "Chưa chắc -> tra từ điển: [C] / [U]"
                ]
              }
            ]
          },
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "Danh từ đếm được (countable): đếm trực tiếp bằng 1, 2, 3... được, có dạng số ít và số nhiều",
                "c": [
                  "a book -> two books"
                ]
              },
              {
                "t": "Danh từ không đếm được (uncountable): không đếm trực tiếp, không thêm -s, luôn coi là số ít",
                "c": [
                  "water, advice, information"
                ]
              },
              {
                "t": "Hiểu đơn giản: tự hỏi \"có nói được two ___ không?\"",
                "c": [
                  "two books ✓ -> đếm được",
                  "two waters ✗ -> không đếm được (phải nói two glasses of water)"
                ]
              },
              {
                "t": "Vì sao phải phân biệt? Vì nó quyết định cách chọn:",
                "c": [
                  "Mạo từ: a / an hay Ø (nhớ lại bài mạo từ)",
                  "Từ chỉ số lượng: some / any, many / much, few / little",
                  "Động từ: is hay are"
                ]
              }
            ]
          },
          {
            "t": "1. Danh từ đếm được",
            "c": [
              {
                "t": "1.1. Số ít: a / an + N, động từ chia số ít",
                "c": [
                  "a book, an apple",
                  "This book is interesting."
                ]
              },
              {
                "t": "1.2. Số nhiều: N + s / es, động từ chia số nhiều",
                "c": [
                  "books, buses, babies, knives (nhớ lại bài đuôi s / es)",
                  "These books are interesting."
                ]
              },
              {
                "t": "1.3. Số nhiều bất quy tắc",
                "c": [
                  "man -> men",
                  "woman -> women",
                  "child -> children",
                  "person -> people",
                  "foot -> feet",
                  "tooth -> teeth",
                  "mouse -> mice",
                  "Không đổi: fish, sheep, deer"
                ]
              },
              {
                "t": "1.4. Đi kèm với",
                "c": [
                  "a / an (số ít), the, số đếm (two, three...), Ø (số nhiều, nói chung)",
                  "some / any / many / a few / a lot of (số nhiều)"
                ]
              },
              {
                "t": "1.5. Ví dụ",
                "c": [
                  "I have two brothers.",
                  "There is a cat under the table.",
                  "There are three cats under the table."
                ]
              }
            ]
          },
          {
            "t": "2. Danh từ không đếm được",
            "c": [
              {
                "t": "2.1. Đặc điểm",
                "c": [
                  "Không có a / an, không thêm -s",
                  {
                    "t": "Động từ chia số ít",
                    "c": [
                      "Water is important",
                      "Information is useful."
                    ]
                  }
                ]
              },
              {
                "t": "2.2. Nhóm thường gặp",
                "c": [
                  "Chất lỏng, chất liệu, thức ăn dạng khối: water, milk, coffee, rice, sugar, wood",
                  "Khái niệm trừu tượng: love, time, advice, information, knowledge, music, news",
                  "Tên gọi chung của một nhóm đồ vật: furniture, luggage, equipment, money, traffic",
                  "Thời tiết: weather, rain, snow"
                ]
              },
              {
                "t": "2.3. Cạm bẫy: tiếng Việt đếm được nhưng tiếng Anh thì không",
                "c": [
                  "advice (lời khuyên)",
                  "information (thông tin)",
                  "furniture (đồ đạc)",
                  "luggage (hành lý)",
                  "homework (bài tập về nhà)",
                  "equipment (thiết bị)",
                  "news (tin tức)"
                ]
              },
              {
                "t": "2.4. Ví dụ",
                "c": [
                  "I need some advice.",
                  "The weather is nice today.",
                  "Money is not everything."
                ]
              },
              {
                "t": "Có ngoại lệ: một số từ vừa đếm được vừa không",
                "c": [
                  "coffee (cà phê) / a coffee (một tách cà phê)",
                  "paper (giấy) / a paper (một bài báo, một tờ báo)",
                  "hair (tóc) / a hair (một sợi tóc)",
                  "experience (kinh nghiệm) / an experience (một trải nghiệm)",
                  "time (thời gian) / three times (ba lần)",
                  "chicken (thịt gà) / a chicken (một con gà)"
                ]
              }
            ]
          },
          {
            "t": "3. Đếm danh từ không đếm được bằng đơn vị",
            "c": [
              {
                "t": "3.1. Công thức: số + đơn vị + of + danh từ không đếm được",
                "c": [
                  "Đơn vị thêm -s khi số nhiều, danh từ chính giữ nguyên",
                  "two glasses of water (KHÔNG PHẢI two glass of waters)"
                ]
              },
              {
                "t": "3.2. Các đơn vị hay dùng",
                "c": [
                  "Đồ chứa: a glass of water, a cup of coffee, a bottle of milk, a bowl of rice",
                  "Mảnh, mẩu: a piece of advice, a piece of information, a piece of furniture, a piece of paper",
                  "Lát, ổ, thanh: a slice of bread, a loaf of bread, a bar of chocolate",
                  "Đo lường: a kilo of rice, a litre of milk, a metre of cloth"
                ]
              },
              {
                "t": "3.3. Ví dụ",
                "c": [
                  "Can I have a glass of water?",
                  "She gave me two pieces of advice."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "Hỏi số lượng của danh từ không đếm được: How much...? -> A glass. / Two kilos.",
                  "Nói \"a piece of\" là cách an toàn nhất khi không nhớ đơn vị riêng"
                ]
              }
            ]
          },
          {
            "t": "4. SOME / ANY (Một vài, một ít / Nào, bất kỳ)",
            "c": [
              {
                "t": "4.1. Công thức: some / any + danh từ đếm được số nhiều HOẶC danh từ không đếm được",
                "c": [
                  "some books, some water",
                  "any books, any water"
                ]
              },
              {
                "t": "4.2. SOME: câu khẳng định",
                "c": [
                  "I have some books.",
                  "I need some water.",
                  {
                    "t": "Có ngoại lệ: câu mời, đề nghị, xin phép mà người nói mong nhận được \"có\" thì vẫn dùng some",
                    "c": [
                      "Would you like some tea?",
                      "Can I have some water?"
                    ]
                  }
                ]
              },
              {
                "t": "4.3. ANY: câu phủ định và câu hỏi",
                "c": [
                  "I don't have any books.",
                  "Do you have any water?",
                  {
                    "t": "Có ngoại lệ: any trong câu khẳng định = bất kỳ",
                    "c": [
                      "You can choose any book."
                    ]
                  }
                ]
              },
              {
                "t": "4.4. Dấu hiệu nhận biết",
                "c": [
                  {
                    "t": "Câu có not, never, hardly -> any (hardly any = gần như không)",
                    "c": [
                      {
                        "t": "Bản gốc: \"not, never, hardly, **no** -> any\" → **no** không đi với any: I have no money. = I don't have any money. (không nói \"no any\")",
                        "k": "fix"
                      }
                    ]
                  },
                  "Câu hỏi Yes / No -> any (trừ lời mời, đề nghị)"
                ]
              },
              {
                "t": "Ghi chú",
                "c": [
                  "Something / someone / somewhere (khẳng định)",
                  "Anything / anyone / anywhere (phủ định, nghi vấn)",
                  "Everyone / Anyone / Someone + IS (động từ số ít, như đã ghi ở bài hiện tại đơn)"
                ]
              }
            ]
          },
          {
            "t": "5. MANY / MUCH / A LOT OF / LOTS OF (Nhiều)",
            "c": [
              {
                "t": "5.1. Công thức",
                "c": [
                  "many + danh từ đếm được SỐ NHIỀU",
                  "much + danh từ KHÔNG đếm được",
                  "a lot of / lots of + cả hai loại"
                ]
              },
              {
                "t": "5.2. Cách dùng",
                "c": [
                  "many, much: chủ yếu dùng trong câu phủ định và câu hỏi",
                  "Câu khẳng định: ưu tiên a lot of / lots of (tự nhiên hơn)"
                ]
              },
              {
                "t": "5.3. Ví dụ",
                "c": [
                  "How many students are in your class?",
                  "I don't have much time.",
                  "She has a lot of friends.",
                  "We have lots of homework."
                ]
              },
              {
                "t": "5.4. Dấu hiệu nhận biết",
                "c": [
                  "How many...? hỏi số lượng đếm được",
                  "How much...? hỏi số lượng không đếm được (hoặc hỏi giá: How much is it?)",
                  "too many / too much, so many / so much dùng được cả trong câu khẳng định"
                ]
              },
              {
                "t": "Ghi chú",
                "c": [
                  {
                    "t": "Có ngoại lệ: very much, so much, too much đứng một mình sau động từ vẫn dùng được",
                    "c": [
                      "Thank you very much."
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "6. FEW / A FEW / LITTLE / A LITTLE (Ít)",
            "c": [
              {
                "t": "6.1. Công thức",
                "c": [
                  "(a) few + danh từ đếm được số nhiều",
                  "(a) little + danh từ không đếm được"
                ]
              },
              {
                "t": "6.2. Có \"a\" hay không có \"a\" khác nhau hoàn toàn về nghĩa",
                "c": [
                  "a few / a little = một vài, một ít (nhưng đủ dùng) -> nghĩa tích cực",
                  "few / little = rất ít, gần như không có (không đủ) -> nghĩa tiêu cực"
                ]
              },
              {
                "t": "6.3. Ví dụ",
                "c": [
                  "I have a few friends here. -> ổn rồi",
                  "I have few friends here. -> buồn",
                  "There is a little milk in the fridge. -> đủ dùng",
                  "There is little milk in the fridge."
                ]
              },
              {
                "t": "6.4. Mẹo nhớ",
                "c": [
                  "Có \"a\" = có chút để dùng. Không có \"a\" = gần như không còn gì."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "quite a few = khá nhiều (nghĩa ngược với few)",
                  "fewer + đếm được, less + không đếm được: fewer cars, less traffic"
                ]
              }
            ]
          },
          {
            "t": "7. Bảng tổng hợp từ chỉ số lượng",
            "c": [
              {
                "t": "a / an",
                "c": [
                  "Đếm được số ít",
                  "Hay dùng trong: Khẳng định"
                ]
              },
              {
                "t": "some",
                "c": [
                  "Đếm được số nhiều",
                  "Không đếm được",
                  "Hay dùng trong: Khẳng định, lời mời"
                ]
              },
              {
                "t": "any",
                "c": [
                  "Đếm được số nhiều",
                  "Không đếm được",
                  "Hay dùng trong: Phủ định, nghi vấn"
                ]
              },
              {
                "t": "many",
                "c": [
                  "Đếm được số nhiều",
                  "Hay dùng trong: Phủ định, nghi vấn"
                ]
              },
              {
                "t": "much",
                "c": [
                  "Không đếm được",
                  "Hay dùng trong: Phủ định, nghi vấn"
                ]
              },
              {
                "t": "a lot of / lots of",
                "c": [
                  "Đếm được số nhiều",
                  "Không đếm được",
                  "Hay dùng trong: Khẳng định"
                ]
              },
              {
                "t": "a few / few",
                "c": [
                  "Đếm được số nhiều",
                  "Hay dùng trong: Khẳng định"
                ]
              },
              {
                "t": "a little / little",
                "c": [
                  "Không đếm được",
                  "Hay dùng trong: Khẳng định"
                ]
              },
              {
                "t": "enough",
                "c": [
                  "Đếm được số nhiều",
                  "Không đếm được",
                  "Hay dùng trong: Mọi loại câu"
                ]
              },
              "Liên hệ với bài mạo từ: a / an chỉ đi với đếm được số ít; số nhiều và không đếm được khi nói chung thì dùng Ø (Dogs are loyal. Water is essential.)."
            ]
          },
          {
            "t": "8. Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "Không thêm -s và không dùng a / an với danh từ không đếm được",
                "c": [
                  "informations (SAI) -> information",
                  "an advice (SAI) -> a piece of advice / some advice",
                  "furnitures (SAI) -> furniture / pieces of furniture"
                ]
              },
              {
                "t": "Nhầm many với much",
                "c": [
                  "much books (SAI) -> many books",
                  "many water (SAI) -> much water / a lot of water"
                ]
              },
              {
                "t": "Nhầm few với little",
                "c": [
                  "a few water (SAI) -> a little water",
                  "a little friends (SAI) -> a few friends"
                ]
              },
              {
                "t": "Động từ đi theo loại danh từ",
                "c": [
                  "The information is useful. (không đếm được -> số ít)",
                  "The books are useful. (đếm được số nhiều -> số nhiều)"
                ]
              },
              {
                "t": "Danh từ có đuôi -s nhưng KHÔNG phải số nhiều",
                "c": [
                  "news, mathematics, physics, economics -> chia động từ số ít: The news is good."
                ]
              },
              {
                "t": "Danh từ luôn là số nhiều",
                "c": [
                  {
                    "t": "people, police -> chia động từ số nhiều",
                    "c": [
                      "The police are here."
                    ]
                  }
                ]
              },
              {
                "t": "Không dịch thẳng từ tiếng Việt",
                "c": [
                  "Đếm được: \"nhiều bạn bè\" = many friends",
                  "Không đếm được: \"nhiều tiền\" = a lot of money (phủ định = don't have much money)",
                  "Tiếng Việt dùng chung \"nhiều\", tiếng Anh phải chọn theo loại danh từ"
                ]
              }
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "I need ___ advice about my CV.",
          "a": "some",
          "opts": [
            "an",
            "many",
            "a few"
          ],
          "ex": "advice không đếm được → some advice (không dùng an / many / a few)."
        },
        {
          "lv": 1,
          "q": "How ___ money do you have left until payday?",
          "a": "much",
          "opts": [
            "many",
            "few",
            "a few"
          ],
          "ex": "money không đếm được → How much."
        },
        {
          "lv": 1,
          "q": "How ___ cups of coffee did you drink today?",
          "a": "many",
          "opts": [
            "much",
            "little",
            "a little"
          ],
          "ex": "cups đếm được số nhiều → How many."
        },
        {
          "lv": 1,
          "q": "There ___ a lot of traffic on the bridge this morning.",
          "a": "is",
          "opts": [
            "are",
            "were",
            "be"
          ],
          "ex": "traffic không đếm được → động từ số ít: is."
        },
        {
          "lv": 1,
          "q": "The news ___ not good: my rent is going up again.",
          "a": "is",
          "opts": [
            "are",
            "were",
            "be"
          ],
          "ex": "news có đuôi -s nhưng không đếm được → is."
        },
        {
          "lv": 1,
          "q": "The police ___ outside our building.",
          "a": "are",
          "opts": [
            "is",
            "was",
            "has"
          ],
          "ex": "police luôn là số nhiều → are."
        },
        {
          "lv": 1,
          "q": "Can I have a ___ of water, please?",
          "a": "glass",
          "opts": [
            "glasses",
            "piece",
            "waters"
          ],
          "ex": "Đơn vị + of + danh từ không đếm được: a glass of water."
        },
        {
          "lv": 1,
          "q": "My nephew lost two ___ (tooth) this week, and now he's richer than me.",
          "a": "teeth",
          "opts": [],
          "ex": "Số nhiều bất quy tắc: tooth → teeth."
        },
        {
          "lv": 1,
          "q": "We don't have ___ eggs, so no bánh xèo tonight.",
          "a": "any",
          "opts": [
            "some",
            "much",
            "a little"
          ],
          "ex": "Câu phủ định + đếm được số nhiều → any."
        },
        {
          "lv": 1,
          "q": "Would you like ___ tea?",
          "a": "some",
          "opts": [
            "any",
            "many",
            "a few"
          ],
          "ex": "Lời mời mong người nghe nói \"có\" → vẫn dùng some."
        },
        {
          "lv": 1,
          "q": "She gave me three ___ of advice.",
          "a": "pieces",
          "opts": [
            "piece",
            "advices",
            "a piece"
          ],
          "ex": "Đơn vị thêm -s, danh từ chính giữ nguyên: three pieces of advice."
        },
        {
          "lv": 1,
          "q": "I bought some new ___ for my apartment.",
          "a": "furniture",
          "opts": [
            "furnitures",
            "a furniture",
            "furniture's"
          ],
          "ex": "furniture không đếm được → không thêm -s, không dùng a."
        },
        {
          "lv": 2,
          "q": "I have ___ friends in Da Nang, so I'm never bored there.",
          "a": "a few",
          "opts": [
            "few",
            "a little",
            "little"
          ],
          "ex": "a few + đếm được số nhiều, nghĩa tích cực (có vài người, đủ vui)."
        },
        {
          "lv": 2,
          "q": "There's ___ milk left — just enough for one coffee.",
          "a": "a little",
          "opts": [
            "a few",
            "few",
            "many"
          ],
          "ex": "milk không đếm được; còn chút, đủ dùng → a little."
        },
        {
          "lv": 2,
          "q": "He has ___ patience, so don't keep him waiting.",
          "a": "little",
          "opts": [
            "a little",
            "few",
            "a few"
          ],
          "ex": "little = gần như không có (tiêu cực); patience không đếm được."
        },
        {
          "lv": 2,
          "q": "I'm trying to spend ___ money on bubble tea this month.",
          "a": "less",
          "opts": [
            "fewer",
            "little",
            "few"
          ],
          "ex": "less + không đếm được (money); fewer + đếm được."
        },
        {
          "lv": 2,
          "q": "There are ___ cars on the road at 6 a.m. than at 8 a.m.",
          "a": "fewer",
          "opts": [
            "less",
            "little",
            "much"
          ],
          "ex": "fewer + đếm được số nhiều (cars)."
        },
        {
          "lv": 2,
          "q": "We had ___ homework that I didn't go to bed until 2 a.m.",
          "a": "so much",
          "opts": [
            "so many",
            "so few",
            "a few"
          ],
          "ex": "homework không đếm được → so much … that."
        },
        {
          "lv": 3,
          "q": "A: Is there ___ information about the trip? — B: Yes, it's all in the group chat.",
          "a": "any",
          "opts": [
            "an",
            "many",
            "a few"
          ],
          "ex": "Câu hỏi + không đếm được → any information (không nói an information)."
        },
        {
          "lv": 3,
          "q": "A: How much luggage do you have? — B: Just ___.",
          "a": "two bags",
          "opts": [
            "two luggages",
            "two luggage",
            "a luggage"
          ],
          "ex": "luggage không đếm được → đếm bằng bags / suitcases."
        },
        {
          "lv": 3,
          "q": "A: Are you rich now? — B: Not really. I don't have ___ money left after paying rent.",
          "a": "much",
          "opts": [
            "many",
            "few",
            "a few"
          ],
          "ex": "Phủ định + không đếm được → much."
        },
        {
          "lv": 3,
          "q": "A: Why are you so happy? — B: My boss gave me ___ good news today!",
          "a": "some",
          "opts": [
            "a",
            "many",
            "a few"
          ],
          "ex": "news không đếm được → some good news / a piece of good news, không dùng a."
        },
        {
          "lv": 3,
          "q": "A: Want to grab a coffee? — B: I've already had three ___ today. My heart is doing cardio.",
          "a": "coffees",
          "opts": [
            "coffee",
            "cup of coffees",
            "coffee's"
          ],
          "ex": "coffee khi chỉ số tách thì đếm được: three coffees (= three cups of coffee)."
        },
        {
          "lv": 3,
          "q": "A: How was your trip to Hoi An? — B: Amazing. It was ___ I'll never forget.",
          "a": "an experience",
          "opts": [
            "experience",
            "a experience",
            "experiences"
          ],
          "ex": "experience = một trải nghiệm (đếm được) → an experience; experience = kinh nghiệm thì không đếm được."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "Can I have a glass of water, please?",
          "vi": "Cho mình xin một ly nước nhé?"
        },
        {
          "lv": 1,
          "en": "I don't have much time today.",
          "vi": "Hôm nay mình không có nhiều thời gian."
        },
        {
          "lv": 1,
          "en": "How many people are coming to the party?",
          "vi": "Bao nhiêu người sẽ đến bữa tiệc?"
        },
        {
          "lv": 1,
          "en": "There's a little rice left in the pot.",
          "vi": "Trong nồi còn một ít cơm."
        },
        {
          "lv": 1,
          "en": "The news is on at seven.",
          "vi": "Thời sự chiếu lúc 7 giờ."
        },
        {
          "lv": 1,
          "en": "Could you give me some advice?",
          "vi": "Bạn cho mình vài lời khuyên được không?"
        },
        {
          "lv": 3,
          "en": "I have a lot of plans for the weekend, but very little energy.",
          "vi": "Mình có cả đống kế hoạch cho cuối tuần, nhưng năng lượng thì gần như bằng không."
        },
        {
          "lv": 3,
          "en": "My aunt always gives me a lot of advice about marriage, even though nobody asked.",
          "vi": "Dì lúc nào cũng cho mình cả đống lời khuyên chuyện chồng con, dù chẳng ai hỏi."
        },
        {
          "lv": 3,
          "en": "We don't have any furniture yet, so we eat banh mi on the floor.",
          "vi": "Nhà chưa có đồ đạc gì nên tụi mình ngồi bệt dưới sàn ăn bánh mì."
        },
        {
          "lv": 3,
          "en": "There were too many people at the café, so we took our coffee to go.",
          "vi": "Quán cà phê đông quá nên tụi mình mua mang đi."
        },
        {
          "lv": 3,
          "en": "I spent so much money on Black Friday that my wallet needs a vacation.",
          "vi": "Mình tiêu nhiều tiền dịp Black Friday đến mức cái ví cũng cần đi nghỉ dưỡng."
        },
        {
          "lv": 3,
          "en": "Only a few people know that my quick nap usually lasts three hours.",
          "vi": "Chỉ vài người biết \"giấc ngủ ngắn\" của mình thường kéo dài ba tiếng."
        }
      ]
    },
    {
      "id": "np09",
      "date": "2026-11-30",
      "title": "NP09 - Giới từ (thời gian, nơi chốn, đi kèm động từ và tính từ)",
      "level": "B1",
      "grammar": {
        "t": "NP09 - Giới từ (thời gian, nơi chốn, đi kèm động từ và tính từ)",
        "c": [
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "Bản chất",
                "c": [
                  "Giới từ phần lớn là collocation",
                  "Học theo cụm thay vì học quy tắc",
                  "Sai giới từ là lỗi nhỏ nhưng lặp lại rất nhiều"
                ]
              },
              {
                "t": "Sau giới từ",
                "c": [
                  "Danh từ",
                  "Đại từ tân ngữ",
                  "V-ing",
                  "KHÔNG dùng to V"
                ]
              },
              {
                "t": "Phạm vi bài",
                "c": [
                  "Thời gian",
                  "Nơi chốn",
                  "Động từ + giới từ",
                  "Tính từ + giới từ",
                  "Danh từ + giới từ",
                  "Cụm giới từ",
                  "Cặp dễ nhầm",
                  "Mẫu câu Speaking",
                  "Lỗi hay gặp"
                ]
              },
              {
                "t": "Dùng trong Speaking",
                "c": [
                  "Chọn cụm quen thuộc",
                  "Ưu tiên cụm chính xác",
                  "Luyện thành câu hoàn chỉnh"
                ]
              }
            ]
          },
          {
            "t": "1. Giới từ thời gian",
            "c": [
              {
                "t": "1.1. Nền tảng",
                "c": [
                  {
                    "t": "AT = thời điểm",
                    "c": [
                      "at 7 a.m.",
                      "at noon",
                      "at night",
                      "at the moment",
                      "at the weekend (Anh - Anh)"
                    ]
                  },
                  {
                    "t": "ON = ngày",
                    "c": [
                      "on Monday",
                      "on my birthday",
                      "on Friday evening",
                      "on the weekend (Anh - Mỹ)"
                    ]
                  },
                  {
                    "t": "IN = khoảng dài",
                    "c": [
                      "in the morning",
                      "in July",
                      "in 2020",
                      "in the 1990s",
                      "in the past"
                    ]
                  }
                ]
              },
              {
                "t": "1.2. Case dễ sai",
                "c": [
                  "in the morning nhưng at night",
                  "on Monday morning (đổi sang ON)",
                  {
                    "t": "KHÔNG dùng giới từ trước",
                    "c": [
                      "every",
                      "next",
                      "last",
                      "this",
                      "tomorrow",
                      "yesterday"
                    ]
                  },
                  "at Christmas = kỳ nghỉ lễ",
                  "on Christmas Day = ngày lễ"
                ]
              },
              {
                "t": "1.3. Khoảng thời gian",
                "c": [
                  {
                    "t": "for + khoảng",
                    "c": [
                      "for two years"
                    ]
                  },
                  {
                    "t": "since + mốc",
                    "c": [
                      "since 2020"
                    ]
                  },
                  {
                    "t": "during + sự kiện",
                    "c": [
                      "during the holiday"
                    ]
                  },
                  {
                    "t": "in = sau bao lâu",
                    "c": [
                      "in two weeks"
                    ]
                  },
                  {
                    "t": "within = trong vòng",
                    "c": [
                      "within two weeks"
                    ]
                  },
                  {
                    "t": "over = suốt quá trình",
                    "c": [
                      "over the years",
                      "over the last decade"
                    ]
                  }
                ]
              },
              {
                "t": "1.4. Hạn chót và kéo dài",
                "c": [
                  {
                    "t": "by = muộn nhất là",
                    "c": [
                      "by Friday"
                    ]
                  },
                  {
                    "t": "until = tới lúc",
                    "c": [
                      "until Friday"
                    ]
                  },
                  "before / after",
                  "from ... to",
                  "from ... through (Anh - Mỹ)"
                ]
              },
              {
                "t": "1.5. Dùng trong Speaking",
                "c": [
                  "I have lived here since 2018.",
                  "I usually study in the evening.",
                  "I am free on Sunday.",
                  "I will finish it by Friday.",
                  "I worked there for three years.",
                  "During the summer I travel a lot.",
                  "At the moment I am working on a project."
                ]
              },
              {
                "t": "Ghi chú",
                "c": [
                  "Cặp dễ nhầm về thời gian xem mục 7"
                ]
              }
            ]
          },
          {
            "t": "2. Giới từ nơi chốn",
            "c": [
              {
                "t": "2.1. Nền tảng",
                "c": [
                  {
                    "t": "AT = điểm",
                    "c": [
                      "at home",
                      "at work",
                      "at the airport",
                      "at the door",
                      "at a party",
                      "at university"
                    ]
                  },
                  {
                    "t": "ON = bề mặt / tuyến",
                    "c": [
                      "on the table",
                      "on the second floor",
                      "on the street",
                      "on the bus",
                      "on the phone",
                      "on the internet"
                    ]
                  },
                  {
                    "t": "IN = không gian bao quanh",
                    "c": [
                      "in the room",
                      "in Hanoi",
                      "in a car",
                      "in the picture",
                      "in the sky"
                    ]
                  }
                ]
              },
              {
                "t": "2.2. Case dễ sai",
                "c": [
                  {
                    "t": "Phương tiện nhỏ = IN",
                    "c": [
                      "in a car",
                      "in a taxi"
                    ]
                  },
                  {
                    "t": "Phương tiện lớn = ON",
                    "c": [
                      "on a bus",
                      "on a train",
                      "on a plane"
                    ]
                  },
                  {
                    "t": "Đi bộ",
                    "c": [
                      "on foot"
                    ]
                  },
                  "in the street (Anh - Anh)",
                  "on the street (Anh - Mỹ)"
                ]
              },
              {
                "t": "2.3. Cụm nơi chốn cố định",
                "c": [
                  "on the left",
                  "on the right",
                  "at the top of",
                  "at the bottom of",
                  "in the middle of",
                  "at the back of",
                  "in front of",
                  "in the corner = góc trong phòng",
                  "at the corner = góc đường",
                  "on the way to"
                ]
              },
              {
                "t": "2.4. Chuyển động",
                "c": [
                  "to",
                  "into",
                  "onto",
                  "out of",
                  "through",
                  "across",
                  "along",
                  "towards",
                  {
                    "t": "in vs into",
                    "c": [
                      "He is in the room.",
                      "He walked into the room."
                    ]
                  }
                ]
              },
              {
                "t": "2.5. Dùng trong Speaking",
                "c": [
                  "I grew up in a small town.",
                  "I live on the second floor.",
                  "I work at a design company.",
                  "I go to work by motorbike.",
                  "There is a park near my house.",
                  "It is located in the north of Vietnam.",
                  "It is next to the river."
                ]
              },
              {
                "t": "Ghi chú",
                "c": [
                  "arrive in = thành phố / nước",
                  "arrive at = nơi nhỏ",
                  {
                    "t": "reach = không cần giới từ (reach the airport); get to + nơi chốn (get to the airport), riêng get home không có to",
                    "c": [
                      {
                        "t": "Bản gốc: \"get to / reach = không cần giới từ\" → chỉ **reach** không cần giới từ; **get to** đã có sẵn \"to\"",
                        "k": "fix"
                      }
                    ]
                  },
                  "go home (KHÔNG to)",
                  "at home / at school / at work = không the"
                ]
              }
            ]
          },
          {
            "t": "3. Giới từ đi kèm động từ",
            "c": [
              {
                "t": "3.1. Công thức",
                "c": [
                  "V + giới từ + N",
                  "V + giới từ + V-ing",
                  "V + O + giới từ + N"
                ]
              },
              {
                "t": "3.2. Nhóm ON",
                "c": [
                  "depend on",
                  "rely on",
                  "focus on",
                  "concentrate on",
                  "insist on",
                  "comment on",
                  "spend money on",
                  "agree on = thống nhất vấn đề"
                ]
              },
              {
                "t": "3.3. Nhóm IN",
                "c": [
                  "believe in",
                  "succeed in",
                  "result in",
                  "specialise in",
                  "participate in",
                  "take part in",
                  "engage in"
                ]
              },
              {
                "t": "3.4. Nhóm WITH",
                "c": [
                  "agree with = đồng ý với người",
                  "deal with",
                  "cope with",
                  "struggle with",
                  "help sb with sth",
                  "provide sb with sth"
                ]
              },
              {
                "t": "3.5. Nhóm FOR",
                "c": [
                  "apply for",
                  "ask for",
                  "wait for",
                  "look for",
                  "search for",
                  "pay for",
                  "stand for",
                  "apologise for",
                  "thank sb for",
                  "blame sb for"
                ]
              },
              {
                "t": "3.6. Nhóm TO",
                "c": [
                  "belong to",
                  "refer to",
                  "contribute to",
                  "lead to",
                  "adapt to",
                  "react to",
                  "respond to",
                  "listen to",
                  "apologise to sb",
                  {
                    "t": "TO là giới từ -> + V-ing",
                    "c": [
                      "look forward to",
                      "object to",
                      "get used to",
                      "commit to"
                    ]
                  }
                ]
              },
              {
                "t": "3.7. Nhóm ABOUT",
                "c": [
                  "care about",
                  "worry about",
                  "complain about",
                  "argue about",
                  "hear about",
                  "forget about",
                  "talk about"
                ]
              },
              {
                "t": "3.8. Nhóm FROM",
                "c": [
                  "suffer from",
                  "benefit from",
                  "recover from",
                  "graduate from",
                  "differ from",
                  "protect sb from",
                  "prevent sb from"
                ]
              },
              {
                "t": "3.9. Nhóm OF",
                "c": [
                  "consist of",
                  "approve of",
                  "dream of",
                  "take care of",
                  "remind sb of",
                  "accuse sb of"
                ]
              },
              {
                "t": "3.10. Nhóm AT",
                "c": [
                  "look at",
                  "laugh at",
                  "stare at",
                  "aim at"
                ]
              },
              {
                "t": "3.11. V + O + giới từ",
                "c": [
                  "thank sb for sth",
                  "blame sb for sth",
                  "accuse sb of sth",
                  "congratulate sb on sth",
                  "prevent sb from V-ing",
                  "stop sb from V-ing",
                  "provide sb with sth",
                  "invite sb to sth",
                  "spend time on sth",
                  "spend time V-ing"
                ]
              },
              {
                "t": "3.12. Cùng động từ khác giới từ khác nghĩa",
                "c": [
                  "look at = nhìn",
                  "look for = tìm",
                  "look after = chăm sóc",
                  "look into = điều tra",
                  "look up to = ngưỡng mộ",
                  "think about = cân nhắc",
                  "think of = nảy ra ý",
                  "care about = quan tâm",
                  "care for = chăm sóc / thích"
                ]
              },
              {
                "t": "3.13. Động từ KHÔNG cần giới từ",
                "c": [
                  "discuss",
                  "mention",
                  "marry",
                  "enter",
                  "reach",
                  "contact",
                  "attend",
                  "approach",
                  "answer"
                ]
              },
              {
                "t": "3.14. Dùng trong Speaking",
                "c": [
                  "I depend on public transport.",
                  "I focus on one task at a time.",
                  "I deal with stress by exercising.",
                  "I am looking forward to the weekend.",
                  "I take part in a lot of group projects.",
                  "I spend a lot of time on social media.",
                  "I benefit from a regular routine."
                ]
              }
            ]
          },
          {
            "t": "4. Giới từ đi kèm tính từ",
            "c": [
              {
                "t": "4.1. Công thức",
                "c": [
                  "be + adj + giới từ + N",
                  "be + adj + giới từ + V-ing"
                ]
              },
              {
                "t": "4.2. Nhóm AT",
                "c": [
                  "good at",
                  "bad at",
                  "brilliant at",
                  "surprised at",
                  "amazed at",
                  "shocked at"
                ]
              },
              {
                "t": "4.3. Nhóm IN",
                "c": [
                  "interested in",
                  "involved in",
                  "experienced in",
                  "rich in"
                ]
              },
              {
                "t": "4.4. Nhóm OF",
                "c": [
                  "afraid of",
                  "scared of",
                  "proud of",
                  "tired of",
                  "full of",
                  "capable of",
                  "aware of",
                  "fond of",
                  "jealous of",
                  "ashamed of",
                  "typical of"
                ]
              },
              {
                "t": "4.5. Nhóm ABOUT",
                "c": [
                  "worried about",
                  "nervous about",
                  "excited about",
                  "passionate about",
                  "curious about",
                  "concerned about",
                  "enthusiastic about",
                  "serious about"
                ]
              },
              {
                "t": "4.6. Nhóm FOR",
                "c": [
                  "famous for",
                  "known for",
                  "responsible for",
                  "ready for",
                  "late for",
                  "suitable for",
                  "grateful for",
                  "sorry for"
                ]
              },
              {
                "t": "4.7. Nhóm WITH",
                "c": [
                  "satisfied with",
                  "pleased with",
                  "familiar with",
                  "obsessed with",
                  "fed up with",
                  "crowded with",
                  "impressed with"
                ]
              },
              {
                "t": "4.8. Nhóm TO",
                "c": [
                  "similar to",
                  "married to",
                  "close to",
                  "allergic to",
                  "rude to",
                  "kind to",
                  {
                    "t": "TO là giới từ -> + V-ing",
                    "c": [
                      "addicted to",
                      "committed to",
                      "dedicated to",
                      "used to",
                      "opposed to",
                      "exposed to"
                    ]
                  }
                ]
              },
              {
                "t": "4.9. Nhóm ON / FROM",
                "c": [
                  {
                    "t": "ON",
                    "c": [
                      "keen on",
                      "based on",
                      "dependent on"
                    ]
                  },
                  {
                    "t": "FROM",
                    "c": [
                      "different from",
                      "far from",
                      "free from",
                      "absent from"
                    ]
                  }
                ]
              },
              {
                "t": "4.10. Cặp dễ nhầm",
                "c": [
                  "angry at = việc",
                  "angry with = người",
                  "tired of = chán",
                  "tired from = mệt do",
                  "good at = giỏi",
                  "good for = tốt cho",
                  "sorry for = xin lỗi",
                  "sorry about = tiếc về",
                  "afraid of + V-ing = sợ gây ra",
                  "afraid to V = ngại làm"
                ]
              },
              {
                "t": "4.11. Dùng trong Speaking",
                "c": [
                  "I am keen on photography.",
                  "I am quite passionate about languages.",
                  "I am not very good at drawing.",
                  "I am fond of reading.",
                  "I am used to getting up early.",
                  "I am responsible for the final report.",
                  "I am a bit nervous about public speaking."
                ]
              }
            ]
          },
          {
            "t": "5. Giới từ đi kèm danh từ",
            "c": [
              {
                "t": "5.1. Công thức",
                "c": [
                  "N + giới từ + N",
                  "N + giới từ + V-ing"
                ]
              },
              {
                "t": "5.2. Nhóm IN",
                "c": [
                  "increase in",
                  "decrease in",
                  "rise in",
                  "fall in",
                  "change in",
                  "interest in",
                  "belief in",
                  "experience in",
                  "success in"
                ]
              },
              {
                "t": "5.3. Nhóm FOR",
                "c": [
                  "reason for",
                  "need for",
                  "demand for",
                  "respect for",
                  "talent for",
                  "passion for",
                  "reputation for",
                  "preparation for",
                  "cure for",
                  "responsibility for"
                ]
              },
              {
                "t": "5.4. Nhóm TO",
                "c": [
                  "solution to",
                  "answer to",
                  "key to",
                  "access to",
                  "attitude to / towards",
                  "reaction to",
                  "response to",
                  "threat to",
                  "damage to",
                  "contribution to",
                  "invitation to"
                ]
              },
              {
                "t": "5.5. Nhóm OF",
                "c": [
                  "cause of",
                  "lack of",
                  "advantage of",
                  "disadvantage of",
                  "benefit of",
                  "knowledge of",
                  "fear of",
                  "habit of",
                  "sense of",
                  "possibility of",
                  "chance of"
                ]
              },
              {
                "t": "5.6. Nhóm ON",
                "c": [
                  "effect on",
                  "impact on",
                  "influence on",
                  "emphasis on",
                  "pressure on",
                  "ban on",
                  "restriction on",
                  "book on"
                ]
              },
              {
                "t": "5.7. Nhóm WITH / BETWEEN",
                "c": [
                  {
                    "t": "WITH",
                    "c": [
                      "problem with",
                      "trouble with",
                      "contact with",
                      "relationship with",
                      "connection with"
                    ]
                  },
                  {
                    "t": "BETWEEN",
                    "c": [
                      "difference between",
                      "gap between",
                      "link between",
                      "relationship between",
                      "contrast between",
                      "similarity between"
                    ]
                  }
                ]
              },
              {
                "t": "5.8. Cặp dễ nhầm",
                "c": [
                  {
                    "t": "effect of + nguyên nhân, effect on + đối tượng chịu ảnh hưởng",
                    "c": [
                      "The effect of smoking on health is serious.",
                      {
                        "t": "Bản gốc: \"effect on (SAI: effect of)\" → **effect of** không sai: the effect **of** X **on** Y",
                        "k": "fix"
                      }
                    ]
                  },
                  {
                    "t": "cause of = nguyên nhân của; cause for + concern / celebration = lý do để (lo, mừng)",
                    "c": [
                      "The cause of the fire is still unknown.",
                      {
                        "t": "Bản gốc: \"cause of (SAI: cause for)\" → **cause for** vẫn đúng trong cụm cố định *cause for concern / celebration*",
                        "k": "fix"
                      }
                    ]
                  },
                  "reason for (SAI: reason of)",
                  "solution to (SAI: solution of)",
                  {
                    "t": "increase in + loại",
                    "c": [
                      "an increase in sales"
                    ]
                  },
                  {
                    "t": "increase of + con số",
                    "c": [
                      "an increase of 10%"
                    ]
                  },
                  {
                    "t": "increase by + mức tăng (động từ)",
                    "c": [
                      "Sales increased by 10%."
                    ]
                  },
                  "advantage of sth",
                  "advantage over sb"
                ]
              },
              {
                "t": "5.9. Dùng trong Speaking",
                "c": [
                  "There is a big difference between city life and rural life.",
                  "I think technology has a huge impact on young people.",
                  "The main reason for this is cost.",
                  "One advantage of living in a city is access to services.",
                  "There has been an increase in the cost of living.",
                  "I have some experience in sales."
                ]
              }
            ]
          },
          {
            "t": "6. Cụm giới từ thông dụng",
            "c": [
              {
                "t": "6.1. Nguyên nhân",
                "c": [
                  "because of",
                  "due to",
                  "thanks to",
                  "as a result of"
                ]
              },
              {
                "t": "6.2. Tương phản và thay thế",
                "c": [
                  "despite",
                  "in spite of",
                  "apart from",
                  "except for",
                  "regardless of",
                  "instead of"
                ]
              },
              {
                "t": "6.3. Quan điểm",
                "c": [
                  "in my opinion",
                  "according to",
                  "in terms of",
                  "in favour of",
                  "on behalf of",
                  "in charge of"
                ]
              },
              {
                "t": "6.4. Mức độ",
                "c": [
                  "at least",
                  "at most",
                  "at all",
                  "on average",
                  "in general",
                  "on the whole",
                  "in particular"
                ]
              },
              {
                "t": "6.5. Cách thức",
                "c": [
                  "by accident",
                  "by mistake",
                  "by chance",
                  "on purpose",
                  "in person",
                  "in detail",
                  "in a hurry",
                  "by hand",
                  "by heart",
                  "in cash",
                  "by credit card"
                ]
              },
              {
                "t": "6.6. Trạng thái",
                "c": [
                  "in trouble",
                  "in danger",
                  "in love",
                  "in a mess",
                  "on holiday",
                  "on sale",
                  "at risk",
                  "under pressure",
                  "under control",
                  "out of date",
                  "out of order",
                  "out of work"
                ]
              },
              {
                "t": "6.7. Dùng trong Speaking",
                "c": [
                  "I stayed home because of the rain.",
                  "Apart from work I enjoy cooking.",
                  "In terms of cost it is quite cheap.",
                  "According to my friend it is worth a visit.",
                  "I am in charge of the budget.",
                  "In general I prefer quiet places.",
                  "I like the food in particular.",
                  "I did it by accident."
                ]
              }
            ]
          },
          {
            "t": "7. Cặp dễ nhầm",
            "c": [
              {
                "t": "in time / on time",
                "c": [
                  {
                    "t": "in time = kịp lúc",
                    "c": [
                      "I arrived in time for the film."
                    ]
                  },
                  {
                    "t": "on time = đúng giờ",
                    "c": [
                      "The train left on time."
                    ]
                  }
                ]
              },
              {
                "t": "in the end / at the end",
                "c": [
                  {
                    "t": "in the end = cuối cùng",
                    "c": [
                      "In the end we took a taxi."
                    ]
                  },
                  {
                    "t": "at the end of = cuối của",
                    "c": [
                      "At the end of the film I cried."
                    ]
                  }
                ]
              },
              {
                "t": "at first / at the beginning of",
                "c": [
                  {
                    "t": "at first = lúc đầu (sau đó khác đi)",
                    "c": [
                      "At first I was nervous."
                    ]
                  },
                  {
                    "t": "at the beginning of = đầu của",
                    "c": [
                      "At the beginning of the year I set goals."
                    ]
                  }
                ]
              },
              {
                "t": "by / until",
                "c": [
                  {
                    "t": "by = hạn chót",
                    "c": [
                      "Finish it by Friday."
                    ]
                  },
                  {
                    "t": "until = kéo dài tới lúc",
                    "c": [
                      "Wait until Friday."
                    ]
                  }
                ]
              },
              {
                "t": "for / since / during",
                "c": [
                  "for = bao lâu",
                  "since = từ mốc",
                  "during = trong sự kiện"
                ]
              },
              {
                "t": "between / among",
                "c": [
                  "between = giữa 2 vật",
                  "among = giữa nhiều vật"
                ]
              },
              {
                "t": "beside / besides",
                "c": [
                  "beside = cạnh",
                  "besides = ngoài ra"
                ]
              },
              {
                "t": "in / into",
                "c": [
                  "in = trạng thái tĩnh",
                  "into = chuyển động vào"
                ]
              },
              {
                "t": "on / onto",
                "c": [
                  "on = trên",
                  "onto = lên trên"
                ]
              },
              {
                "t": "shout at / shout to",
                "c": [
                  "shout at = quát mắng",
                  "shout to = gọi to"
                ]
              },
              {
                "t": "throw at / throw to",
                "c": [
                  "throw at = ném vào",
                  "throw to = ném cho bắt"
                ]
              },
              {
                "t": "on / about",
                "c": [
                  "a book on = sách học thuật",
                  "a talk about = nói chung"
                ]
              },
              {
                "t": "like / as",
                "c": [
                  {
                    "t": "like = giống như",
                    "c": [
                      "He works like a manager."
                    ]
                  },
                  {
                    "t": "as = với vai trò",
                    "c": [
                      "He works as a manager."
                    ]
                  }
                ]
              },
              {
                "t": "by / with",
                "c": [
                  {
                    "t": "by = người làm",
                    "c": [
                      "written by a student"
                    ]
                  },
                  {
                    "t": "with = dụng cụ",
                    "c": [
                      "cut with a knife"
                    ]
                  }
                ]
              },
              {
                "t": "at / in / on + phương tiện truyền thông",
                "c": [
                  "on TV",
                  "on the radio",
                  "in the newspaper",
                  "on the internet"
                ]
              }
            ]
          },
          {
            "t": "8. Mẫu câu Speaking theo chủ đề",
            "c": [
              {
                "t": "Quê quán và nơi ở",
                "c": [
                  "I grew up in ...",
                  "It is located in ...",
                  "It is famous for ...",
                  "It is close to ...",
                  "I am used to living in ...",
                  "It depends on the season."
                ]
              },
              {
                "t": "Công việc và học tập",
                "c": [
                  "I work as a ...",
                  "I work for a ...",
                  "I am in charge of ...",
                  "I am responsible for ...",
                  "I specialise in ...",
                  "I take part in ...",
                  "I have experience in ...",
                  "I am good at ..."
                ]
              },
              {
                "t": "Sở thích",
                "c": [
                  "I am keen on ...",
                  "I am fond of ...",
                  "I am passionate about ...",
                  "I spend a lot of time on ...",
                  "I am looking forward to ...",
                  "I am into ... (thân mật)"
                ]
              },
              {
                "t": "Ý kiến",
                "c": [
                  "In my opinion ...",
                  "In terms of ...",
                  "According to ...",
                  "On the whole ...",
                  "It depends on ...",
                  "It has a big impact on ...",
                  "I am in favour of ...",
                  "I am against ..."
                ]
              },
              {
                "t": "Kể chuyện",
                "c": [
                  "At first ...",
                  "In the end ...",
                  "At that time ...",
                  "During my childhood ...",
                  "By accident ...",
                  "I was in a hurry."
                ]
              },
              {
                "t": "So sánh",
                "c": [
                  "compared to ...",
                  "in comparison with ...",
                  "similar to ...",
                  "different from ...",
                  "the difference between ... and ...",
                  "the advantage of ... over ..."
                ]
              }
            ]
          },
          {
            "t": "9. Lỗi hay gặp",
            "c": [
              {
                "t": "Thêm giới từ thừa",
                "c": [
                  "discuss about (SAI) -> discuss",
                  "mention about (SAI) -> mention",
                  "marry with (SAI) -> marry",
                  "enter into the room (SAI) -> enter the room",
                  "reach to (SAI) -> reach",
                  {
                    "t": "emphasise on (SAI) -> emphasise",
                    "c": [
                      "danh từ: emphasis on"
                    ]
                  },
                  "answer to the question (SAI) -> answer the question"
                ]
              },
              {
                "t": "Sai giới từ",
                "c": [
                  "depend of (SAI) -> depend on",
                  "interested about (SAI) -> interested in",
                  "good in (SAI) -> good at",
                  "married with (SAI) -> married to",
                  "different with (SAI) -> different from",
                  "arrive to (SAI) -> arrive at / in",
                  "participate to (SAI) -> participate in",
                  "pay attention on (SAI) -> pay attention to"
                ]
              },
              {
                "t": "Thiếu giới từ",
                "c": [
                  "listen music (SAI) -> listen to music",
                  "wait someone (SAI) -> wait for someone",
                  "explain me (SAI) -> explain to me"
                ]
              },
              {
                "t": "Sau giới từ phải là V-ing",
                "c": [
                  "interested in learn (SAI) -> learning",
                  "look forward to see (SAI) -> seeing",
                  "Nhận biết: sau \"to\" thay được bằng danh từ thì \"to\" là giới từ"
                ]
              },
              {
                "t": "used to / be used to",
                "c": [
                  {
                    "t": "used to + V = thói quen quá khứ",
                    "c": [
                      "I used to live in a village."
                    ]
                  },
                  {
                    "t": "be used to + V-ing = đã quen",
                    "c": [
                      "I am used to living in a city."
                    ]
                  }
                ]
              },
              {
                "t": "Giới từ đứng cuối câu",
                "c": [
                  "What are you looking at?",
                  "Who are you talking to?"
                ]
              },
              {
                "t": "Ảnh hưởng tiếng Việt",
                "c": [
                  "\"ở\" = at / on / in",
                  "\"với\" = with / to / from",
                  "\"cho\" = for / to",
                  "\"về\" = about / on"
                ]
              }
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "I usually wake up ___ 6 a.m. — on a good day.",
          "a": "at",
          "opts": [
            "on",
            "in",
            "by"
          ],
          "ex": "Giờ cụ thể → at."
        },
        {
          "lv": 1,
          "q": "My birthday is ___ March, but nobody ever remembers it.",
          "a": "in",
          "opts": [
            "on",
            "at",
            "for"
          ],
          "ex": "Tháng → in."
        },
        {
          "lv": 1,
          "q": "Let's meet ___ Friday evening.",
          "a": "on",
          "opts": [
            "in",
            "at",
            "by"
          ],
          "ex": "Ngày cụ thể (kể cả Friday evening) → on."
        },
        {
          "lv": 1,
          "q": "I've lived in Da Nang ___ 2019.",
          "a": "since",
          "opts": [
            "for",
            "from",
            "during"
          ],
          "ex": "Mốc thời gian → since."
        },
        {
          "lv": 1,
          "q": "She has worked here ___ three years.",
          "a": "for",
          "opts": [
            "since",
            "during",
            "in"
          ],
          "ex": "Khoảng thời gian → for."
        },
        {
          "lv": 1,
          "q": "I'm ___ home now, in my pajamas.",
          "a": "at",
          "opts": [
            "in",
            "on",
            "to"
          ],
          "ex": "at home (không có the)."
        },
        {
          "lv": 1,
          "q": "We went to Hoi An ___ bus.",
          "a": "by",
          "opts": [
            "on",
            "in",
            "with"
          ],
          "ex": "Phương tiện nói chung → by bus (nói chiếc xe cụ thể thì on the bus)."
        },
        {
          "lv": 1,
          "q": "Can you wait ___ me? I'm almost ready.",
          "a": "for",
          "opts": [
            "to",
            "on",
            "at"
          ],
          "ex": "wait for sb."
        },
        {
          "lv": 1,
          "q": "I'm really good ___ sleeping, not so good ___ waking up.",
          "a": "at / at",
          "opts": [
            "in / at",
            "at / in",
            "on / on"
          ],
          "ex": "good at + V-ing (cả hai chỗ)."
        },
        {
          "lv": 1,
          "q": "I'm interested ___ learning Korean.",
          "a": "in",
          "opts": [
            "about",
            "on",
            "at"
          ],
          "ex": "interested in."
        },
        {
          "lv": 1,
          "q": "Please listen ___ me — this is important.",
          "a": "to",
          "opts": [
            "at",
            "for",
            "on"
          ],
          "ex": "listen to sb / sth."
        },
        {
          "lv": 1,
          "q": "Whether we go to the beach depends ___ the weather.",
          "a": "on",
          "opts": [
            "of",
            "in",
            "from"
          ],
          "ex": "depend on (không nói depend of)."
        },
        {
          "lv": 2,
          "q": "Please send me the report ___ Friday — no later.",
          "a": "by",
          "opts": [
            "until",
            "since",
            "during"
          ],
          "ex": "Hạn chót (muộn nhất là) → by."
        },
        {
          "lv": 2,
          "q": "I'll be in the office ___ 6 p.m., then I'm going home.",
          "a": "until",
          "opts": [
            "by",
            "since",
            "for"
          ],
          "ex": "Kéo dài tới lúc → until."
        },
        {
          "lv": 2,
          "q": "I fell asleep ___ the meeting. Twice.",
          "a": "during",
          "opts": [
            "for",
            "since",
            "while"
          ],
          "ex": "during + sự kiện (the meeting); while + mệnh đề."
        },
        {
          "lv": 2,
          "q": "We discussed ___ the budget for two hours.",
          "a": "Ø (không cần giới từ)",
          "opts": [
            "about",
            "on",
            "for"
          ],
          "ex": "discuss + tân ngữ trực tiếp, không có about."
        },
        {
          "lv": 2,
          "q": "What's the main reason ___ the price increase?",
          "a": "for",
          "opts": [
            "of",
            "about",
            "to"
          ],
          "ex": "reason for (không nói reason of)."
        },
        {
          "lv": 2,
          "q": "Social media has a huge impact ___ teenagers.",
          "a": "on",
          "opts": [
            "to",
            "for",
            "with"
          ],
          "ex": "impact on."
        },
        {
          "lv": 3,
          "q": "A: Ready for Saturday? — B: Yes! I'm really looking forward to ___ you.",
          "a": "seeing",
          "opts": [
            "see",
            "saw",
            "seen"
          ],
          "ex": "look forward to + V-ing (to là giới từ)."
        },
        {
          "lv": 3,
          "q": "A: When did you arrive ___ Singapore? — B: Last night, at 2 a.m. Please don't talk to me yet.",
          "a": "in",
          "opts": [
            "at",
            "to",
            "on"
          ],
          "ex": "arrive in + thành phố / nước; arrive at + nơi nhỏ."
        },
        {
          "lv": 3,
          "q": "A: Is she still single? — B: No, she's married ___ a dentist now.",
          "a": "to",
          "opts": [
            "with",
            "for",
            "by"
          ],
          "ex": "married to sb (không nói married with)."
        },
        {
          "lv": 3,
          "q": "A: Did the film start late? — B: No, it started ___, but I didn't get there ___ to see the beginning.",
          "a": "on time / in time",
          "opts": [
            "in time / on time",
            "on time / on time",
            "in time / in time"
          ],
          "ex": "on time = đúng giờ; in time = kịp lúc."
        },
        {
          "lv": 3,
          "q": "A: Why are you so angry? — B: My boss is blaming me ___ his mistake. Again.",
          "a": "for",
          "opts": [
            "of",
            "about",
            "on"
          ],
          "ex": "blame sb for sth."
        },
        {
          "lv": 3,
          "q": "A: Is life in Saigon very different ___ life in Hue? — B: Totally. Even the traffic jams are different.",
          "a": "from",
          "opts": [
            "with",
            "of",
            "for"
          ],
          "ex": "different from (không nói different with)."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "I usually study in the evening.",
          "vi": "Mình thường học vào buổi tối."
        },
        {
          "lv": 1,
          "en": "I'm free on Sunday afternoon.",
          "vi": "Chiều Chủ Nhật mình rảnh."
        },
        {
          "lv": 1,
          "en": "I live on the third floor.",
          "vi": "Mình ở tầng ba."
        },
        {
          "lv": 1,
          "en": "I'm good at cooking but bad at cleaning.",
          "vi": "Mình nấu ăn giỏi nhưng dọn dẹp thì dở."
        },
        {
          "lv": 1,
          "en": "Can you wait for me at the coffee shop?",
          "vi": "Bạn đợi mình ở quán cà phê nhé?"
        },
        {
          "lv": 1,
          "en": "I'm looking forward to the weekend.",
          "vi": "Mình đang mong tới cuối tuần."
        },
        {
          "lv": 3,
          "en": "I've lived in Da Nang since 2019, and I still get lost on the way to the airport.",
          "vi": "Mình sống ở Đà Nẵng từ 2019 mà vẫn lạc đường ra sân bay."
        },
        {
          "lv": 3,
          "en": "I'm responsible for the monthly report, so I'm in trouble at the end of every month.",
          "vi": "Mình phụ trách báo cáo tháng nên cuối tháng nào cũng gặp rắc rối."
        },
        {
          "lv": 3,
          "en": "In my opinion, coffee has a bigger impact on my mood than my salary does.",
          "vi": "Theo mình, cà phê ảnh hưởng tới tâm trạng mình còn nhiều hơn cả lương."
        },
        {
          "lv": 3,
          "en": "I need to finish this by Friday, but my motivation won't arrive until Monday.",
          "vi": "Mình phải xong việc này trước thứ Sáu, mà động lực thì tới thứ Hai mới đến."
        },
        {
          "lv": 3,
          "en": "My mom keeps comparing me to my cousin, who is married to a doctor.",
          "vi": "Mẹ cứ so sánh mình với đứa em họ, đứa đã lấy chồng bác sĩ."
        },
        {
          "lv": 3,
          "en": "We took a taxi because of the rain, and in the end we were still late.",
          "vi": "Tụi mình đi taxi vì trời mưa, rốt cuộc vẫn trễ."
        }
      ]
    },
    {
      "id": "np10",
      "date": "2026-12-03",
      "title": "NP10 - Tính từ, trạng từ & các dạng so sánh",
      "level": "B1",
      "grammar": {
        "t": "NP10 - Tính từ, trạng từ & các dạng so sánh",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  "Tính từ = bổ nghĩa cho danh từ",
                  {
                    "t": "Trạng từ = bổ nghĩa cho:",
                    "c": [
                      "động từ",
                      "tính từ",
                      "trạng từ khác",
                      "cả câu"
                    ]
                  },
                  {
                    "t": "So sánh = dùng chính hai loại từ này để đặt hai thứ cạnh nhau:",
                    "c": [
                      "hơn",
                      "nhất",
                      "bằng",
                      "càng... càng..."
                    ]
                  }
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  "Tính từ trả lời “như thế nào?” cho CÁI GÌ → a fast plane",
                  "Trạng từ trả lời “như thế nào?” cho VIỆC GÌ → flies fast",
                  "So sánh → hỏi thêm một câu: “so với cái gì?” → than / as / the"
                ]
              },
              {
                "t": "2.3. Vì sao phải phân biệt?",
                "c": [
                  "Chọn sai loại từ là lỗi nhỏ nhưng lộ ngay: He drives very careful (SAI) → carefully",
                  {
                    "t": "Loại từ quyết định đuôi và cách so sánh:",
                    "c": [
                      "“-ly”",
                      "“-er” / “-est”",
                      "more / most"
                    ]
                  },
                  "Tiếng Việt dùng một chữ cho cả hai (“nhanh”), tiếng Anh thì phải chọn"
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại ghi chú ở NP01: Tính - Danh - Động - Trạng. Bài này học kỹ hai đầu “Tính” và “Trạng”",
                  "Nhớ lại bài đuôi “s / es”: tính từ KHÔNG thêm “-s” khi đi với danh từ số nhiều (two expensive books)",
                  {
                    "t": "Nhớ lại bài danh từ đếm được: dùng lại ở phần so sánh",
                    "c": [
                      "fewer + đếm được",
                      "less + không đếm được"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "TÍNH TỪ (Adjectives)",
            "c": [
              {
                "t": "3.1. Đứng ở đâu?",
                "c": [
                  "Trước danh từ: a heavy rain",
                  {
                    "t": "Sau động từ nối:",
                    "c": [
                      "be",
                      "look",
                      "feel",
                      "seem",
                      "sound",
                      "get",
                      "become",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The sky looks dark."
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Sau một số đại từ bất định:",
                    "c": [
                      "something important",
                      "anyone interested"
                    ]
                  },
                  {
                    "t": "Chỉ đứng trước danh từ:",
                    "c": [
                      "main → the main runway",
                      "only → my only chance",
                      "former → my former classmate"
                    ]
                  },
                  {
                    "t": "Thường chỉ đứng sau động từ nối (be, feel, fall, stay...):",
                    "c": [
                      "asleep",
                      "afraid",
                      "alive",
                      "alone",
                      "awake",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "He is asleep. (KHÔNG nói an asleep student → a sleeping student)"
                        ]
                      },
                      {
                        "t": "Không chỉ đi với “to be” (bản gốc ghi: động từ nối “tobe”): I feel alone. / He fell asleep. / She stayed awake all night.",
                        "k": "fix"
                      }
                    ]
                  }
                ]
              },
              {
                "t": "3.2. Thứ tự tính từ: OSASCOMP",
                "c": [
                  "Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose + danh từ",
                  {
                    "t": "a nice old leather flight jacket",
                    "c": [
                      "nice = ý kiến",
                      "old = tuổi",
                      "leather = chất liệu",
                      "flight = mục đích"
                    ]
                  },
                  {
                    "t": "a small red Indonesian trainer plane",
                    "c": [
                      "small = cỡ",
                      "red = màu",
                      "Indonesian = xuất xứ",
                      "trainer = mục đích"
                    ]
                  },
                  "Mẹo nhớ: ý kiến của người nói đứng xa danh từ nhất, mục đích / chất liệu dính sát danh từ",
                  "Thực tế chỉ xếp 2 - 3 tính từ một lúc, nhiều hơn nghe rất nặng"
                ]
              },
              {
                "t": "3.3. “-ED” hay “-ING”?",
                "c": [
                  "“-ing” = cái GÂY RA cảm giác: The briefing was boring.",
                  "“-ed” = người NHẬN cảm giác: I was bored.",
                  {
                    "t": "Cặp hay gặp:",
                    "c": [
                      "bored / boring",
                      "tired / tiring",
                      "excited / exciting",
                      "confused / confusing",
                      "annoyed / annoying",
                      "exhausted / exhausting"
                    ]
                  },
                  {
                    "t": "Có ngoại lệ: người cũng có thể là nguồn gây ra cảm giác",
                    "c": [
                      "He is bored = anh ấy thấy chán",
                      "He is boring = anh ấy nhàm chán (khác hẳn!)"
                    ]
                  }
                ]
              },
              {
                "t": "3.4. Ví dụ",
                "c": [
                  "The check flight was exhausting, so I was exhausted by noon. (Chuyến bay kiểm tra mệt kinh khủng, tới trưa là mình kiệt sức.)",
                  "It’s a really interesting plane, and I’m interested in how it handles turbulence. (Máy bay này hay lắm, và mình tò mò xem nó xử lý nhiễu động ra sao.)",
                  "The humidity here was annoying at first, but I’m not annoyed anymore. (Độ ẩm ở đây lúc đầu bực lắm, giờ thì hết bực rồi.)"
                ]
              },
              {
                "t": "3.5. Dấu hiệu nhận biết",
                "c": [
                  "Ngay sau be / feel / look / seem → tính từ",
                  "Có very / really / quite đứng trước và danh từ đứng sau → tính từ",
                  "Tự hỏi: “cái gì gây ra cảm giác?” → “-ing”. “Ai đang cảm thấy?” → “-ed”"
                ]
              },
              {
                "t": "3.6. Dùng trong Speaking",
                "c": [
                  "The food here is really spicy, but I’m getting used to it.",
                  "I was surprised by how humid it is in Indonesia.",
                  "The simulator was exhausting, but the lesson was really interesting."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "Tính từ KHÔNG đổi theo số nhiều: two expensive books (nhớ lại bài đuôi s / es)",
                  "Tính từ ghép có số thì phần số KHÔNG thêm “-s”: a five-hour flight (KHÔNG phải a five-hours flight)",
                  {
                    "t": "the + tính từ = nhóm người (nhớ lại bài mạo từ):",
                    "c": [
                      "the rich",
                      "the elderly"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "TRẠNG TỪ (Adverbs)",
            "c": [
              {
                "t": "4.1. Cách tạo: tính từ + “-ly”",
                "c": [
                  {
                    "t": "Thông thường thêm “-ly”:",
                    "c": [
                      "slow → slowly",
                      "careful → carefully"
                    ]
                  },
                  {
                    "t": "Kết thúc bằng “-y”: “y” → “-ily”:",
                    "c": [
                      "easy → easily",
                      "heavy → heavily"
                    ]
                  },
                  {
                    "t": "Kết thúc bằng “-le”: bỏ “e”, thêm “-y”:",
                    "c": [
                      "possible → possibly",
                      "simple → simply"
                    ]
                  },
                  "Kết thúc bằng “-ic”: thêm “-ally”: basic → basically",
                  {
                    "t": "Có ngoại lệ",
                    "c": [
                      "public → publicly (KHÔNG phải publically)",
                      "true → truly",
                      "whole → wholly"
                    ]
                  }
                ]
              },
              {
                "t": "4.2. Đứng ở đâu trong câu?",
                "c": [
                  "Sau động từ thường, hoặc sau tân ngữ: She drives carefully. / She drove the car carefully.",
                  {
                    "t": "Trước tính từ / trạng từ khác để tăng giảm mức độ:",
                    "c": [
                      "really tired",
                      "extremely well"
                    ]
                  },
                  "Đầu câu, có dấu phẩy (bình luận cả câu): Fortunately, the weather cleared.",
                  {
                    "t": "Trạng từ tần suất (nhớ lại bài hiện tại đơn):",
                    "c": [
                      "Trước động từ thường: He always arrives early.",
                      "Sau be: He is always early."
                    ]
                  },
                  "KHÔNG chen giữa động từ và tân ngữ: I like very much music (SAI) → I like music very much"
                ]
              },
              {
                "t": "4.3. Trạng từ viết giống hệt tính từ",
                "c": [
                  {
                    "t": "Các từ hay gặp:",
                    "c": [
                      "fast",
                      "hard",
                      "late",
                      "early",
                      "high",
                      "low",
                      "straight",
                      "far",
                      "daily",
                      "weekly"
                    ]
                  },
                  {
                    "t": "early, daily, weekly vẫn có “-ly” ở cuối, chỉ là tính từ và trạng từ giống hệt nhau (bản gốc ghi tiêu đề: Trạng từ KHÔNG có đuôi “-ly”)",
                    "k": "fix"
                  },
                  "a fast plane (tính từ) / The plane flew fast (trạng từ)",
                  "a hard exam / He works hard",
                  "Có cặp thêm “-ly” nhưng nghĩa khác hẳn (xem mục 7)"
                ]
              },
              {
                "t": "4.4. Ví dụ",
                "c": [
                  "He landed the plane smoothly. (Anh ấy hạ cánh rất êm.)",
                  "It rained heavily all night. (Cả đêm mưa nặng hạt.)",
                  "Luckily, the engine started on the first try. (May là máy nổ ngay lần đầu.)"
                ]
              },
              {
                "t": "4.5. Dấu hiệu nhận biết",
                "c": [
                  "Chỗ trống bổ nghĩa cho động từ thường (không phải be / look / feel) → trạng từ",
                  {
                    "t": "Đứng trước tính từ / trạng từ để chỉ mức độ → trạng từ:",
                    "c": [
                      "very",
                      "quite",
                      "extremely"
                    ]
                  },
                  "Tự hỏi: “làm như thế nào?” → trạng từ. “Trông như thế nào?” → tính từ"
                ]
              },
              {
                "t": "4.6. Dùng trong Speaking",
                "c": [
                  "I usually get up early, but I stay up late on weekends.",
                  "The instructor explained the procedure very clearly.",
                  "Fortunately, the storm passed before we took off."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "Sau look / feel / sound / taste / smell là tính từ: The soup tastes good. She looks tired.",
                  {
                    "t": "Bổ nghĩa cả câu, hay đứng đầu và có dấu phẩy:",
                    "c": [
                      "fortunately",
                      "honestly",
                      "obviously"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "SO SÁNH HƠN VÀ NHẤT (Comparatives & Superlatives)",
            "c": [
              {
                "t": "5.1. Công thức",
                "c": [
                  {
                    "t": "Ngắn (1 âm tiết): adj + “-er” + than / the + adj + “-est”",
                    "c": [
                      "fast → faster → the fastest",
                      {
                        "t": "Nhớ lại bài đuôi ed: gấp đôi phụ âm cuối:",
                        "c": [
                          "big → bigger → biggest",
                          "hot → hotter → hottest"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Dài (từ 2 âm tiết trở lên): more + adj + than / the most + adj",
                    "c": [
                      "more expensive → the most expensive"
                    ]
                  },
                  {
                    "t": "2 âm tiết kết thúc bằng “-y”: “y” → “-ier” / “-iest”",
                    "c": [
                      "easy → easier → the easiest"
                    ]
                  },
                  {
                    "t": "2 âm tiết khác: thường được cả hai, chọn more / most là an toàn",
                    "c": [
                      "quiet",
                      "narrow",
                      "simple",
                      "clever",
                      {
                        "t": "Khi nói, người bản xứ hay dùng quieter, narrower, simpler, cleverer hơn là more quiet, more simple",
                        "k": "tip"
                      }
                    ]
                  },
                  {
                    "t": "Trạng từ ngắn thêm “-er” / “-est”:",
                    "c": [
                      "fast",
                      "hard",
                      "late",
                      "early"
                    ]
                  },
                  {
                    "t": "Trạng từ còn lại dùng more / most",
                    "c": [
                      "more carefully (KHÔNG phải carefullier)"
                    ]
                  }
                ]
              },
              {
                "t": "5.2. Bất quy tắc",
                "c": [
                  "good / well → better → the best",
                  "bad / badly → worse → the worst",
                  "far → farther / further → the farthest / the furthest",
                  "little → less → the least",
                  "many / much → more → the most",
                  "old → older / elder → the oldest / the eldest (elder / eldest chỉ dùng cho người trong gia đình)"
                ]
              },
              {
                "t": "5.3. Cách dùng",
                "c": [
                  "So sánh hơn: hai đối tượng, đi với than",
                  "So sánh nhất: từ ba đối tượng trở lên, có the (nhớ lại bài mạo từ: so sánh nhất → the)",
                  {
                    "t": "Nhấn mạnh so sánh hơn: much / far / a lot / a bit / slightly + so sánh hơn",
                    "c": [
                      "It’s much cheaper. (KHÔNG nói very cheaper)",
                      {
                        "t": "much / far / a lot = hơn nhiều. a bit / slightly = hơn một chút: It’s a bit cheaper.",
                        "k": "tip"
                      }
                    ]
                  },
                  {
                    "t": "Nhấn mạnh so sánh nhất:",
                    "c": [
                      "by far the best",
                      "easily the best"
                    ]
                  },
                  {
                    "t": "less / fewer (nhớ lại bài danh từ đếm được):",
                    "c": [
                      "less + không đếm được: less traffic",
                      "fewer + đếm được: fewer cars"
                    ]
                  }
                ]
              },
              {
                "t": "5.4. Ví dụ",
                "c": [
                  "The simulator is easier than the real plane. (Simulator dễ hơn máy bay thật.)",
                  "Flying in the morning is smoother than flying in the afternoon. (Bay buổi sáng êm hơn bay buổi chiều.)",
                  "It was the most stressful check flight I’ve ever had. (Đó là chuyến bay kiểm tra căng nhất mình từng trải qua.)"
                ]
              },
              {
                "t": "5.5. Dấu hiệu nhận biết",
                "c": [
                  "Có than → so sánh hơn",
                  "Có the + ... + in / of + nhóm, hoặc ever → so sánh nhất",
                  "Sau so sánh nhất hay là hiện tại hoàn thành: the best ... I’ve ever had (nhớ lại bài hiện tại hoàn thành)"
                ]
              },
              {
                "t": "5.6. Dùng trong Speaking",
                "c": [
                  "It’s much cheaper than I expected.",
                  "That was one of the most interesting lessons I’ve had.",
                  "I feel more confident than I did a month ago.",
                  "The food here is spicier than what I used to eat in Saigon."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "one of the + so sánh nhất + danh từ số nhiều: one of the best pilots",
                  {
                    "t": "most (đa số) khác the most (nhất):",
                    "c": [
                      "Most students passed.",
                      "He is the most talented."
                    ]
                  }
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "Trạng từ so sánh nhất có thể bỏ the: She works (the) hardest.",
                  "So sánh nhất trong cùng một đối tượng thì bỏ the: The lake is deepest here."
                ]
              }
            ]
          },
          {
            "t": "SO SÁNH BẰNG VÀ SO SÁNH KÉP (as ... as, the more ... the more)",
            "c": [
              {
                "t": "6.1. Công thức",
                "c": [
                  "(+) S + be + as + adj + as + N / đại từ",
                  "(-) S + be + not as + adj + as + N / đại từ",
                  "Với trạng từ: as + adv + as → He flies as smoothly as his instructor.",
                  {
                    "t": "Với số lượng:",
                    "c": [
                      "as many + đếm được + as",
                      "as much + không đếm được + as"
                    ]
                  },
                  "Gấp số lần: twice / three times / half + as + adj + as",
                  "So sánh kép: The + so sánh hơn + S + V, the + so sánh hơn + S + V",
                  {
                    "t": "Thay đổi dần: so sánh hơn + and + so sánh hơn",
                    "c": [
                      "louder and louder",
                      "more and more expensive"
                    ]
                  }
                ]
              },
              {
                "t": "6.2. Khi nào dùng?",
                "c": [
                  "as ... as = ngang bằng. not as ... as = kém hơn",
                  "the more ... the more = hai việc cùng tăng (hoặc cùng giảm) theo nhau",
                  "... and ... = đang thay đổi dần theo thời gian"
                ]
              },
              {
                "t": "6.3. Ví dụ",
                "c": [
                  "The simulator is not as scary as the real plane. (Simulator không đáng sợ bằng máy bay thật.)",
                  "The more I fly, the more relaxed I feel. (Càng bay mình càng thấy thoải mái.)",
                  "The weather is getting hotter and hotter. (Thời tiết ngày càng nóng.)",
                  "This plane burns twice as much fuel as the old one. (Chiếc này tốn nhiên liệu gấp đôi chiếc cũ.)"
                ]
              },
              {
                "t": "6.4. Dấu hiệu nhận biết",
                "c": [
                  "Có as ... as → so sánh bằng",
                  "Hai vế đều bắt đầu bằng The + so sánh hơn → so sánh kép",
                  "Hai so sánh hơn giống nhau nối bằng and → thay đổi dần"
                ]
              },
              {
                "t": "6.5. Dùng trong Speaking",
                "c": [
                  "It’s not as hot here as I expected.",
                  "The more I practise, the more confident I get.",
                  "Things are getting easier and easier.",
                  "My English is not as good as I want it to be, but it’s improving."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "the same as / different from:",
                    "c": [
                      "the same size as mine",
                      "different from mine"
                    ]
                  },
                  "Phủ định có thể dùng so ... as (not so tall as) nhưng nghe cũ và trang trọng. Nói thì cứ dùng as"
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "So sánh kép ở dạng rút gọn có thể bỏ S + V: The sooner, the better. (Càng sớm càng tốt.)"
                ]
              }
            ]
          },
          {
            "t": "PHÂN BIỆT CÁC CẶP DỄ NHẦM",
            "c": [
              {
                "t": "7.1. good / well",
                "c": [
                  {
                    "t": "good = tính từ:",
                    "c": [
                      "A good pilot",
                      "The food is good."
                    ]
                  },
                  {
                    "t": "well = trạng từ:",
                    "c": [
                      "He flies well."
                    ]
                  },
                  {
                    "t": "well còn là tính từ khi nói về sức khỏe:",
                    "c": [
                      "I don’t feel well."
                    ]
                  }
                ]
              },
              {
                "t": "7.2. hard / hardly",
                "c": [
                  {
                    "t": "hard = chăm chỉ, vất vả (hay là khó):",
                    "c": [
                      "work hard",
                      "a hard exam"
                    ]
                  },
                  {
                    "t": "hardly = hầu như không (đã gặp ở NP01: hardly ever):",
                    "c": [
                      "I hardly know him."
                    ]
                  },
                  {
                    "t": "hardly đã mang nghĩa phủ định, KHÔNG thêm not:",
                    "c": [
                      "I don’t hardly know him (SAI)"
                    ]
                  }
                ]
              },
              {
                "t": "7.3. late / lately",
                "c": [
                  {
                    "t": "late = trễ:",
                    "c": [
                      "arrive late"
                    ]
                  },
                  {
                    "t": "lately = gần đây (= recently), hay đi với hiện tại hoàn thành:",
                    "c": [
                      "I’ve been tired lately."
                    ]
                  }
                ]
              },
              {
                "t": "7.4. Cặp còn lại",
                "c": [
                  {
                    "t": "near / nearly",
                    "c": [
                      "near = gần",
                      {
                        "t": "nearly = gần như (= almost):",
                        "c": [
                          "nearly finished"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "high / highly",
                    "c": [
                      {
                        "t": "high = cao (vị trí):",
                        "c": [
                          "fly high"
                        ]
                      },
                      {
                        "t": "highly = rất, ở mức cao:",
                        "c": [
                          "highly recommended"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "close / closely",
                    "c": [
                      {
                        "t": "close = gần (khoảng cách):",
                        "c": [
                          "sit close"
                        ]
                      },
                      {
                        "t": "closely = sát sao:",
                        "c": [
                          "watch closely"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "most / mostly",
                    "c": [
                      "most = nhất",
                      {
                        "t": "mostly = chủ yếu:",
                        "c": [
                          "I mostly eat rice at the canteen."
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "t": "7.5. Tính từ hay trạng từ sau động từ nối?",
                "c": [
                  "Mô tả CHỦ NGỮ → tính từ: She looks angry. (cô ấy trông giận)",
                  "Mô tả CÁCH LÀM → trạng từ: She looked at me angrily. (cô ấy nhìn tôi giận dữ)",
                  "Mẹo: thay look bằng be được thì dùng tính từ (She is angry). Không thay được thì thường là trạng từ"
                ]
              },
              {
                "t": "7.6. Tính từ có đuôi “-ly” (KHÔNG phải trạng từ)",
                "c": [
                  {
                    "t": "Các từ hay gặp:",
                    "c": [
                      "friendly",
                      "lovely",
                      "lonely",
                      "likely",
                      "silly",
                      "elderly",
                      "costly"
                    ]
                  },
                  "He is friendly. / He spoke in a friendly way. (KHÔNG nói friendlily)"
                ]
              },
              {
                "t": "7.7. So sánh hơn, nhất, bằng: chọn cái nào?",
                "c": [
                  "Hai đối tượng, khác nhau → so sánh hơn + than",
                  "Ba đối tượng trở lên, chọn ra một → the + so sánh nhất",
                  "Ngang nhau → as ... as",
                  "Hai vế cùng thay đổi → the + so sánh, the + so sánh"
                ]
              },
              {
                "t": "7.8. Dùng trong Speaking",
                "c": [
                  "I’ve been really busy lately, so I hardly have time to cook.",
                  "She looks tired, but she works hard.",
                  "I’m doing well, but I’m not as good as I want to be at landing."
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "8.1. Nhầm tính từ với trạng từ",
                "c": [
                  "He drives very careful (SAI) → carefully",
                  "She speaks English fluent (SAI) → fluently"
                ]
              },
              {
                "t": "8.2. Nhầm good với well",
                "c": [
                  "He plays the guitar good (SAI) → well",
                  "I’m well at maths (SAI) → I’m good at maths"
                ]
              },
              {
                "t": "8.3. So sánh thừa",
                "c": [
                  "more faster (SAI) → faster",
                  "most easiest (SAI) → easiest",
                  "more better (SAI) → better"
                ]
              },
              {
                "t": "8.4. Nhầm than với then",
                "c": [
                  "I’m taller then him (SAI) → than",
                  "than = so sánh. then = rồi, lúc đó"
                ]
              },
              {
                "t": "8.5. Dùng very với so sánh hơn",
                "c": [
                  "very better (SAI) → much better / a lot better"
                ]
              },
              {
                "t": "8.6. So sánh với đại từ",
                "c": [
                  "He is taller than me (thân mật)",
                  "He is taller than I am (trang trọng hơn)"
                ]
              },
              {
                "t": "8.7. Nhầm -ed với -ing",
                "c": [
                  "The lesson was excited (SAI) → exciting",
                  "I’m boring (SAI nếu ý là mình thấy chán) → I’m bored"
                ]
              },
              {
                "t": "8.8. Không dịch thẳng từ tiếng Việt",
                "c": [
                  "“Nhanh” làm cả tính từ lẫn trạng từ: a fast plane / flies fast (hay flies quickly)",
                  "“Rất” không phải lúc nào cũng là very: so sánh hơn dùng much / far / a lot",
                  "“Hơn” không phải lúc nào cũng là more: tính từ ngắn dùng -er",
                  "“Càng ... càng ...” = the + so sánh, the + so sánh. Đừng dịch từng chữ"
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "Hỏi thăm: How are you? - I’m good. / I’m well. (cả hai đều được, nói chuyện thường ngày hay dùng I’m good)",
              "than thường đọc lướt thành /ðən/: cheaper than, better than",
              "as ... as cũng đọc lướt thành /əz/: as big as, as soon as possible",
              "Nói thiếu “-er” là lỗi rất dễ mắc: This one is cheap than that one (SAI) → cheaper than",
              "Đừng quên the khi nói “nhất”: She is best cook (SAI) → the best cook"
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "She sings ___, but never before 10 p.m.",
          "a": "beautifully",
          "opts": [
            "beautiful",
            "beauty",
            "more beautiful"
          ],
          "ex": "Bổ nghĩa cho động từ sings → trạng từ."
        },
        {
          "lv": 1,
          "q": "The soup smells ___. Who cooked it?",
          "a": "good",
          "opts": [
            "well",
            "goodly",
            "best"
          ],
          "ex": "Sau smell / taste / look là tính từ."
        },
        {
          "lv": 1,
          "q": "He speaks English very ___.",
          "a": "well",
          "opts": [
            "good",
            "better",
            "best"
          ],
          "ex": "Bổ nghĩa cho speaks → well, không dùng good."
        },
        {
          "lv": 1,
          "q": "I was ___ during the meeting, so I counted the ceiling tiles.",
          "a": "bored",
          "opts": [
            "boring",
            "bore",
            "boredom"
          ],
          "ex": "-ed = người nhận cảm giác."
        },
        {
          "lv": 1,
          "q": "The meeting was so ___ that even my boss yawned.",
          "a": "boring",
          "opts": [
            "bored",
            "bore",
            "boredom"
          ],
          "ex": "-ing = thứ gây ra cảm giác."
        },
        {
          "lv": 1,
          "q": "This apartment is ___ than my old one, but the rent isn't.",
          "a": "smaller",
          "opts": [
            "small",
            "more small",
            "smallest"
          ],
          "ex": "Tính từ ngắn + -er + than."
        },
        {
          "lv": 1,
          "q": "Today is ___ day of the year. Even my fan has given up.",
          "a": "the hottest",
          "opts": [
            "hotter",
            "the most hot",
            "the hotter"
          ],
          "ex": "So sánh nhất: the + -est, gấp đôi phụ âm cuối (hot → hottest)."
        },
        {
          "lv": 1,
          "q": "The bus is ___ than a taxi, but much slower.",
          "a": "cheaper",
          "opts": [
            "more cheap",
            "cheap",
            "the cheapest"
          ],
          "ex": "Có than → so sánh hơn; cheap là tính từ ngắn."
        },
        {
          "lv": 1,
          "q": "My rent is as ___ as my salary. That's the problem.",
          "a": "high",
          "opts": [
            "higher",
            "highest",
            "highly"
          ],
          "ex": "as + tính từ nguyên mẫu + as."
        },
        {
          "lv": 1,
          "q": "I bought two ___ shirts for the interview.",
          "a": "white",
          "opts": [
            "whites",
            "whitely",
            "a white"
          ],
          "ex": "Tính từ không thêm -s theo danh từ số nhiều."
        },
        {
          "lv": 1,
          "q": "My coffee is getting stronger and ___. So are my deadlines.",
          "a": "stronger",
          "opts": [
            "strong",
            "strongest",
            "more strong"
          ],
          "ex": "So sánh hơn + and + so sánh hơn = ngày càng."
        },
        {
          "lv": 1,
          "q": "This exam is ___ (difficult) than the last one.",
          "a": "more difficult",
          "opts": [],
          "ex": "Tính từ dài → more + tính từ."
        },
        {
          "lv": 1,
          "q": "He is the ___ (bad) cook in my family, but the most confident one.",
          "a": "worst",
          "opts": [],
          "ex": "Bất quy tắc: bad → worse → the worst."
        },
        {
          "lv": 1,
          "q": "She closed the door ___ (quiet) because the baby was asleep.",
          "a": "quietly",
          "opts": [],
          "ex": "Bổ nghĩa cho closed → trạng từ quietly."
        },
        {
          "lv": 2,
          "q": "It's a ___ flight, so bring a pillow.",
          "a": "five-hour",
          "opts": [
            "five-hours",
            "five hours",
            "fives-hour"
          ],
          "ex": "Tính từ ghép có số: danh từ không thêm -s."
        },
        {
          "lv": 2,
          "q": "My new boss is ___ nicer than the old one.",
          "a": "much",
          "opts": [
            "very",
            "more",
            "so"
          ],
          "ex": "Nhấn mạnh so sánh hơn dùng much / far / a lot, không dùng very."
        },
        {
          "lv": 2,
          "q": "She bought a ___ bag at the night market.",
          "a": "nice small black",
          "opts": [
            "black nice small",
            "small black nice",
            "black small nice"
          ],
          "ex": "Ý kiến → cỡ → màu."
        },
        {
          "lv": 2,
          "q": "There are ___ cars on the road at 5 a.m., so I can finally breathe.",
          "a": "fewer",
          "opts": [
            "less",
            "little",
            "much"
          ],
          "ex": "cars đếm được → fewer."
        },
        {
          "lv": 2,
          "q": "I've been working too much ___. Even my plants look worried.",
          "a": "lately",
          "opts": [
            "late",
            "later",
            "latest"
          ],
          "ex": "lately = gần đây; late = trễ."
        },
        {
          "lv": 2,
          "q": "I ___ slept last night. My neighbour was singing karaoke again.",
          "a": "hardly",
          "opts": [
            "hard",
            "harder",
            "hardest"
          ],
          "ex": "hardly = hầu như không."
        },
        {
          "lv": 2,
          "q": "This phone is twice as ___ as my old one, and I use it to do the same three things.",
          "a": "expensive",
          "opts": [
            "more expensive",
            "expensively",
            "most expensive"
          ],
          "ex": "twice + as + tính từ nguyên mẫu + as."
        },
        {
          "lv": 2,
          "q": "The waiter spoke to us ___.",
          "a": "in a friendly way",
          "opts": [
            "friendly",
            "friendlily",
            "with friendly"
          ],
          "ex": "friendly là tính từ, không có trạng từ friendlily."
        },
        {
          "lv": 2,
          "q": "It was one of the most boring ___ (movie) I've ever seen.",
          "a": "movies",
          "opts": [],
          "ex": "one of the + so sánh nhất + danh từ số nhiều."
        },
        {
          "lv": 3,
          "q": "A: You look ___. — B: I know. I slept three hours and I have a deadline at nine.",
          "a": "tired",
          "opts": [
            "tiredly",
            "tiring",
            "tiringly"
          ],
          "ex": "look + tính từ; người cảm thấy → -ed."
        },
        {
          "lv": 3,
          "q": "A: How was your date? — B: He's very ___. He talked about his car for two hours.",
          "a": "boring",
          "opts": [
            "bored",
            "bore",
            "boredom"
          ],
          "ex": "Anh ấy gây chán → boring. He is bored = anh ấy thấy chán."
        },
        {
          "lv": 3,
          "q": "The ___ I earn, the ___ I spend. It's a talent.",
          "a": "more / more",
          "opts": [
            "most / most",
            "much / much",
            "more / most"
          ],
          "ex": "The + so sánh hơn, the + so sánh hơn = càng ... càng ..."
        },
        {
          "lv": 3,
          "q": "A: Is the new manager good? — B: Yes. She works ___, and she ___ ever shouts.",
          "a": "hard / hardly",
          "opts": [
            "hardly / hard",
            "hard / hard",
            "hardly / hardly"
          ],
          "ex": "work hard = làm chăm; hardly ever = hiếm khi."
        },
        {
          "lv": 3,
          "q": "A: Was the simulator easy? — B: No, but it wasn't as scary ___ the real plane.",
          "a": "as",
          "opts": [
            "than",
            "like",
            "so"
          ],
          "ex": "not as ... as = không bằng."
        },
        {
          "lv": 3,
          "q": "A: Why did she leave? — B: No idea. She looked at me ___ and walked out.",
          "a": "angrily",
          "opts": [
            "angry",
            "anger",
            "angrier"
          ],
          "ex": "look at = hành động nhìn → trạng từ. Khác với She looks angry."
        },
        {
          "lv": 3,
          "q": "My cousin is taller ___ me and earns twice as much ___ me. My mother mentions it every Tet.",
          "a": "than / as",
          "opts": [
            "then / as",
            "than / than",
            "as / than"
          ],
          "ex": "Có -er → than; twice as much ... as."
        },
        {
          "lv": 3,
          "q": "A: Which pho place is the best? — B: This one. It's by far the ___ (tasty) in the city.",
          "a": "tastiest/most tasty",
          "opts": [],
          "ex": "by far + the + so sánh nhất; tasty → tastiest."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "I usually drive slowly when it rains.",
          "vi": "Trời mưa thì mình thường chạy xe chậm."
        },
        {
          "lv": 1,
          "en": "I'm tired, but the movie was really interesting.",
          "vi": "Mình mệt, nhưng phim hay thật."
        },
        {
          "lv": 1,
          "en": "The bus is much cheaper than a taxi.",
          "vi": "Đi xe buýt rẻ hơn taxi nhiều."
        },
        {
          "lv": 1,
          "en": "She speaks English very well.",
          "vi": "Cô ấy nói tiếng Anh rất tốt."
        },
        {
          "lv": 1,
          "en": "This is the best coffee in the city.",
          "vi": "Đây là cà phê ngon nhất thành phố."
        },
        {
          "lv": 1,
          "en": "My room is not as big as yours.",
          "vi": "Phòng mình không to bằng phòng bạn."
        },
        {
          "lv": 3,
          "en": "I work hard, but I can hardly pay my rent.",
          "vi": "Mình làm việc chăm chỉ mà hầu như không trả nổi tiền nhà."
        },
        {
          "lv": 3,
          "en": "The more I sleep, the more tired I feel.",
          "vi": "Càng ngủ mình càng thấy mệt."
        },
        {
          "lv": 3,
          "en": "I've been really busy lately, so my dog has a better social life than I do.",
          "vi": "Dạo này mình bận quá, nên con chó nhà mình còn giao du nhiều hơn mình."
        },
        {
          "lv": 3,
          "en": "That was one of the most awkward dates I've ever had.",
          "vi": "Đó là một trong những buổi hẹn hò gượng gạo nhất mình từng có."
        },
        {
          "lv": 3,
          "en": "My boss explained the extra work very clearly, which made it even more depressing.",
          "vi": "Sếp giải thích phần việc thêm rất rõ ràng, nên nghe càng nản hơn."
        },
        {
          "lv": 3,
          "en": "My rent is getting higher and higher, but my salary is surprisingly calm.",
          "vi": "Tiền nhà ngày càng tăng, còn lương mình thì bình thản đến lạ."
        }
      ]
    },
    {
      "id": "np11",
      "date": "2026-12-07",
      "title": "NP11 - Neither / Either / Both (neither… nor, either… or)",
      "level": "B1",
      "grammar": {
        "t": "NP11 - Neither / Either / Both (neither… nor, either… or)",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  "Cả ba từ đều nói về ĐÚNG HAI đối tượng",
                  "both = cả hai",
                  "either = một trong hai (cái nào cũng được)",
                  "neither = không cái nào trong hai",
                  {
                    "t": "Mỗi từ có ba kiểu dùng:",
                    "c": [
                      "Đi với danh từ: both pilots / either answer / neither pilot",
                      "Đi với of + từ xác định (the / my / these / đại từ): both of them / either of them / neither of them",
                      "Cặp liên từ: both ... and / either ... or / neither ... nor"
                    ]
                  }
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  "both = có luôn cả hai",
                  "either = chọn một, cái nào cũng ok",
                  "neither = loại luôn cả hai",
                  "Mẹo nhớ: neither = not + either (không + một trong hai)"
                ]
              },
              {
                "t": "2.3. Vì sao phải phân biệt?",
                "c": [
                  {
                    "t": "Cả ba đều xoay quanh “hai cái” nên dễ lẫn, nhưng chia động từ mỗi từ một kiểu",
                    "c": [
                      "Both are",
                      "Either is",
                      "Neither is"
                    ]
                  },
                  "Tiếng Việt hay nói “không ... cũng không ...” → tiếng Anh là neither ... nor, không thêm not",
                  "Lỗi kinh điển là phủ định kép: Neither of them doesn’t know (SAI)"
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại bài danh từ đếm được: cả ba từ chỉ đi với đếm được vì đang nói về hai đối tượng",
                  {
                    "t": "Riêng cặp both ... and / either ... or / neither ... nor thì nối được cả danh từ không đếm được: both rice and coffee, neither the heat nor the humidity",
                    "k": "tip"
                  },
                  "Nhớ lại bài mạo từ: sau both / either / neither + of phải có từ xác định: both of the pilots",
                  "Nhớ lại bài đuôi s / es: neither of them likes (động từ thêm “-s” vì chia số ít)"
                ]
              }
            ]
          },
          {
            "t": "BOTH (cả hai)",
            "c": [
              {
                "t": "3.1. Công thức",
                "c": [
                  "both + danh từ số nhiều: both pilots",
                  {
                    "t": "both of + the / my / these / đại từ + danh từ số nhiều:",
                    "c": [
                      "both of the pilots",
                      "both of us",
                      {
                        "t": "Sau of là đại từ thì dừng luôn, không thêm danh từ: both of us, either of you, neither of them",
                        "k": "tip"
                      }
                    ]
                  },
                  {
                    "t": "both A and B: nối hai thành phần CÙNG LOẠI",
                    "c": [
                      "danh từ: both the instructor and the student",
                      "tính từ: both tired and hungry",
                      "động từ: both study and work"
                    ]
                  },
                  "Động từ chia số nhiều (nhớ lại bài đuôi s / es: không thêm s): Both are late.",
                  {
                    "t": "Vị trí khi both đứng giữa câu:",
                    "c": [
                      "Sau be: They are both tired.",
                      "Trước động từ thường: They both like the food."
                    ]
                  }
                ]
              },
              {
                "t": "3.2. Khi nào dùng?",
                "c": [
                  "Chỉ dùng cho ĐÚNG HAI đối tượng",
                  "Mang nghĩa khẳng định: cả hai đều có / đều làm",
                  "both ... and = nhấn mạnh cả hai, không bỏ sót cái nào",
                  "Từ ba đối tượng trở lên dùng all, không dùng both"
                ]
              },
              {
                "t": "3.3. Ví dụ",
                "c": [
                  "Both pilots passed the check flight. (Cả hai phi công đều qua bài kiểm tra bay.)",
                  "Both of my instructors are Indonesian. (Cả hai thầy hướng dẫn của mình đều là người Indonesia.)",
                  "I miss both my family and the food in Saigon. (Mình nhớ cả gia đình lẫn đồ ăn ở Sài Gòn.)",
                  "We are both tired after the simulator. (Tụi mình đều mệt sau buổi mô phỏng.)"
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "Trước danh từ có the / my / these thì có thể bỏ of: both (of) the pilots",
                  "Trước đại từ thì KHÔNG bỏ được of: both of them"
                ]
              }
            ]
          },
          {
            "t": "EITHER (một trong hai)",
            "c": [
              {
                "t": "4.1. Công thức",
                "c": [
                  "either + danh từ số ít: either answer",
                  {
                    "t": "either of + the / my / these / đại từ + danh từ số nhiều:",
                    "c": [
                      "either of the answers",
                      "either of them"
                    ]
                  },
                  {
                    "t": "either A or B: hoặc A hoặc B",
                    "c": [
                      "danh từ: either Friday or Saturday",
                      "cụm từ: either on Friday or on Saturday"
                    ]
                  },
                  "Động từ chia số ít (nhớ lại bài đuôi s / es: thêm s): Either of them is fine."
                ]
              },
              {
                "t": "4.2. Khi nào dùng?",
                "c": [
                  "either = chọn một trong hai, cái nào cũng được",
                  "either ... or = hoặc A hoặc B, chỉ một trong hai xảy ra",
                  "either ở cuối câu phủ định = cũng không: I can’t swim either.",
                  "Hai đối tượng thôi. Từ ba trở lên dùng any"
                ]
              },
              {
                "t": "4.3. Ví dụ",
                "c": [
                  "You can take either route to the airport. (Đi đường nào ra sân bay cũng được.)",
                  "Either of the two flights is fine. (Chuyến nào trong hai chuyến cũng ổn.)",
                  "We can have the check flight either on Friday or on Saturday. (Mình bay kiểm tra thứ Sáu hoặc thứ Bảy đều được.)",
                  "I don’t speak Indonesian well, and my roommate doesn’t either. (Mình nói tiếng Indonesia chưa tốt, bạn cùng phòng cũng vậy.)"
                ]
              },
              {
                "t": "4.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “hoặc ... hoặc ...” / “một trong hai” / “cái nào cũng được” → either",
                  "Tiếng Việt là “cũng không” ở cuối câu phủ định → either",
                  "Có or nối hai vế, đầu câu có either → either ... or"
                ]
              },
              {
                "t": "4.5. Dùng trong Speaking",
                "c": [
                  "Either day works for me.",
                  "You can call me either in the morning or in the evening.",
                  "I don’t like the humidity here, and my friends don’t either."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "either of + danh từ số nhiều nhưng động từ thường chia số ít:",
                    "c": [
                      "Either of them is"
                    ]
                  },
                  {
                    "t": "either ... or: động từ chia theo chủ ngữ gần động từ nhất:",
                    "c": [
                      "Either the instructor or the students are late.",
                      "Either the students or the instructor is late."
                    ]
                  }
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "Nói thân mật hay gặp either of + số nhiều + động từ số nhiều: Either of them are fine. Còn bài viết thì nên dùng số ít"
                ]
              }
            ]
          },
          {
            "t": "NEITHER (không cái nào trong hai)",
            "c": [
              {
                "t": "5.1. Công thức",
                "c": [
                  "neither + danh từ số ít: neither pilot",
                  {
                    "t": "neither of + the / my / these / đại từ + danh từ số nhiều:",
                    "c": [
                      "neither of the pilots",
                      "neither of them"
                    ]
                  },
                  {
                    "t": "neither A nor B: không A mà cũng không B",
                    "c": [
                      "danh từ: neither the weather nor the food",
                      "tính từ: neither tired nor hungry"
                    ]
                  },
                  "Động từ chia số ít, ở dạng KHẲNG ĐỊNH: Neither of them knows.",
                  {
                    "t": "Trả lời “cũng không”: Neither + trợ động từ + chủ ngữ",
                    "c": [
                      "Neither do I.",
                      "Neither can he.",
                      {
                        "t": "Nói thân mật hay dùng Me neither. (= Neither do I / Neither can I ...): “I can’t swim.” “Me neither.”",
                        "k": "tip"
                      }
                    ]
                  }
                ]
              },
              {
                "t": "5.2. Khi nào dùng?",
                "c": [
                  "neither = không cái nào trong hai, đã mang nghĩa phủ định nên KHÔNG thêm not",
                  "neither ... nor = không ... cũng không ...",
                  "Neither + trợ động từ + chủ ngữ = “tôi cũng không”, dùng để đồng ý với câu phủ định",
                  "Hai đối tượng thôi. Từ ba trở lên dùng none"
                ]
              },
              {
                "t": "5.3. Ví dụ",
                "c": [
                  "Neither pilot was late for the briefing. (Cả hai phi công đều không trễ buổi hướng dẫn.)",
                  "Neither of my roommates speaks Vietnamese. (Cả hai bạn cùng phòng của mình đều không nói tiếng Việt.)",
                  "Neither the weather nor the food was a problem. (Thời tiết lẫn đồ ăn đều không phải vấn đề.)",
                  "“I don’t like the humidity.” “Neither do I.” (“Mình không thích độ ẩm.” “Mình cũng vậy.”)"
                ]
              },
              {
                "t": "5.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “không ... cũng không ...” / “không cái nào trong hai” → neither",
                  "Có nor nối hai vế, đầu câu có neither → neither ... nor",
                  "Sau neither động từ đã khẳng định, không còn not"
                ]
              },
              {
                "t": "5.5. Dùng trong Speaking",
                "c": [
                  "Neither of my instructors speaks Vietnamese, so I practise English all day.",
                  "Neither the heat nor the humidity bothers me anymore.",
                  "“I can’t sleep in this heat.” “Neither can I.”"
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "neither = not + either: nhớ đúng mẹo này là khỏi nhầm phủ định kép",
                  {
                    "t": "neither ... nor: động từ chia theo chủ ngữ gần động từ nhất:",
                    "c": [
                      "Neither the instructor nor the students were ready.",
                      "Neither the students nor the instructor was ready."
                    ]
                  }
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "Nói thân mật hay gặp neither of + số nhiều + động từ số nhiều: Neither of them know. Bài viết thì nên dùng số ít"
                ]
              }
            ]
          },
          {
            "t": "PHÂN BIỆT BOTH / EITHER / NEITHER",
            "c": [
              {
                "t": "6.1. Nhìn vào nghĩa",
                "c": [
                  {
                    "t": "both = cả hai đều có",
                    "c": [
                      "Both answers are right."
                    ]
                  },
                  {
                    "t": "either = một trong hai, cái nào cũng được",
                    "c": [
                      "Either answer is right."
                    ]
                  },
                  {
                    "t": "neither = không cái nào",
                    "c": [
                      "Neither answer is right."
                    ]
                  }
                ]
              },
              {
                "t": "6.2. Chia động từ thế nào?",
                "c": [
                  "both + số nhiều: Both are",
                  "both ... and ...: luôn số nhiều: Both the instructor and the student are ready.",
                  "either / neither + danh từ số ít: Either pilot is / Neither pilot is",
                  "either of / neither of + danh từ số nhiều: động từ số ít (trang trọng)",
                  "either ... or / neither ... nor: chia theo chủ ngữ gần động từ nhất"
                ]
              },
              {
                "t": "6.3. Hai hay ba đối tượng?",
                "c": [
                  "Hai đối tượng: both / either / neither",
                  {
                    "t": "Ba đối tượng trở lên: mỗi từ có một từ thay thế",
                    "c": [
                      "both → all: All three pilots passed.",
                      "either → any: Any of the three routes is fine.",
                      "neither → none: None of the three pilots was late."
                    ]
                  }
                ]
              },
              {
                "t": "6.4. Cặp liên từ: đừng ghi nhầm cặp",
                "c": [
                  "both ... and ... (KHÔNG phải both ... or)",
                  "either ... or ... (KHÔNG phải either ... nor)",
                  "neither ... nor ... (KHÔNG phải neither ... or)",
                  "Mẹo nhớ: chữ n đi với nhau: neither ... nor (cùng chữ n), còn either ... or"
                ]
              },
              {
                "t": "6.5. Dùng trong Speaking",
                "c": [
                  "You can sit in either seat. Both are fine.",
                  "Neither is perfect, but either will work.",
                  "I like both, so I can’t choose."
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "7.1. Phủ định kép với neither",
                "c": [
                  "Neither of them doesn’t know (SAI) → Neither of them knows",
                  "I don’t know neither of them (SAI) → I know neither of them / I don’t know either of them"
                ]
              },
              {
                "t": "7.2. Nhầm cặp liên từ",
                "c": [
                  "neither ... or (SAI) → neither ... nor",
                  "either ... nor (SAI) → either ... or",
                  "both ... or (SAI) → both ... and"
                ]
              },
              {
                "t": "7.3. Dùng cho ba đối tượng trở lên",
                "c": [
                  "Either of the three routes (SAI) → Any of the three routes",
                  "Neither of the three pilots (SAI) → None of the three pilots"
                ]
              },
              {
                "t": "7.4. Chia động từ sai với both",
                "c": [
                  "Both of them is late (SAI) → Both of them are late"
                ]
              },
              {
                "t": "7.5. Bỏ of trước đại từ",
                "c": [
                  "both us (SAI) → both of us",
                  "neither them (SAI) → neither of them"
                ]
              },
              {
                "t": "7.6. Nối hai thành phần không cùng loại",
                "c": [
                  "He is both a pilot and works hard (SAI) → He is both a pilot and a teacher",
                  "Hai vế sau both ... and phải cùng dạng (danh từ với danh từ, tính từ với tính từ)"
                ]
              },
              {
                "t": "7.7. Không dịch thẳng từ tiếng Việt",
                "c": [
                  "“Cả hai đều không” → neither, KHÔNG phải both ... not",
                  "Both of them don’t like it (hay bị hiểu mơ hồ) → Neither of them likes it",
                  {
                    "t": "“Cũng không” cuối câu phủ định → either, KHÔNG phải too",
                    "c": [
                      "I don’t like it too (SAI) → I don’t like it either"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "Đáp lại câu phủ định: “I don’t like it.” - “Me too.” (SAI) → “Me neither.” / “Neither do I.”",
              "Trợ động từ phải theo câu trước: I’m not hungry. → Neither am I. / I didn’t go. → Neither did I. / I’ve never been there. → Neither have I.",
              "Không đảo ngữ là sai: Neither I do (SAI) → Neither do I",
              "either đọc là /ˈiːðər/ hoặc /ˈaɪðər/, neither đọc là /ˈniːðər/ hoặc /ˈnaɪðər/: cách nào cũng đúng",
              "Muốn nói “sao cũng được”: Either is fine. (hai lựa chọn) / Anything is fine. (nhiều lựa chọn)"
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "___ my parents are teachers.",
          "a": "Both",
          "opts": [
            "Either",
            "Neither",
            "Every"
          ],
          "ex": "both (of) my parents + động từ số nhiều (are)."
        },
        {
          "lv": 1,
          "q": "You can pay ___ by card or in cash.",
          "a": "either",
          "opts": [
            "both",
            "neither",
            "all"
          ],
          "ex": "either ... or = hoặc ... hoặc."
        },
        {
          "lv": 1,
          "q": "I like ___ tea and coffee.",
          "a": "both",
          "opts": [
            "either",
            "neither",
            "all"
          ],
          "ex": "both ... and = cả ... lẫn."
        },
        {
          "lv": 1,
          "q": "Neither my laptop ___ my phone is charged. Great start to Monday.",
          "a": "nor",
          "opts": [
            "or",
            "and",
            "but"
          ],
          "ex": "neither đi với nor."
        },
        {
          "lv": 1,
          "q": "Both of them ___ late again.",
          "a": "are",
          "opts": [
            "is",
            "was",
            "be"
          ],
          "ex": "both → động từ số nhiều."
        },
        {
          "lv": 1,
          "q": "A: I can't cook. — B: ___ can I. Let's order something.",
          "a": "Neither",
          "opts": [
            "Either",
            "Both",
            "So"
          ],
          "ex": "Đồng ý với câu phủ định: Neither + trợ động từ + chủ ngữ."
        },
        {
          "lv": 1,
          "q": "I don't eat seafood, and my sister doesn't ___.",
          "a": "either",
          "opts": [
            "too",
            "neither",
            "also"
          ],
          "ex": "“Cũng không” ở cuối câu phủ định → either."
        },
        {
          "lv": 1,
          "q": "My roommate and I are broke. ___ of us has any money, so dinner is instant noodles.",
          "a": "Neither",
          "opts": [
            "Both",
            "All",
            "Either"
          ],
          "ex": "Hai người, không ai có tiền → neither of us + động từ số ít."
        },
        {
          "lv": 1,
          "q": "My two best friends ___ work at the same bank.",
          "a": "both",
          "opts": [
            "either",
            "neither",
            "both of"
          ],
          "ex": "both đứng trước động từ thường: They both work."
        },
        {
          "lv": 1,
          "q": "A: Saturday or Sunday? — B: ___ day is fine with me.",
          "a": "Either",
          "opts": [
            "Both",
            "All",
            "Both of"
          ],
          "ex": "either + danh từ số ít = ngày nào cũng được."
        },
        {
          "lv": 1,
          "q": "I tried on two shirts, but ___ of them fit. I blame the washing machine.",
          "a": "neither",
          "opts": [
            "both",
            "either",
            "all"
          ],
          "ex": "Hai cái, không cái nào vừa → neither of them."
        },
        {
          "lv": 1,
          "q": "We can meet either on Monday ___ on Tuesday.",
          "a": "or",
          "opts": [],
          "ex": "either ... or."
        },
        {
          "lv": 1,
          "q": "Both my brother ___ my sister are married, so guess who gets all the questions at Tet.",
          "a": "and",
          "opts": [],
          "ex": "both ... and."
        },
        {
          "lv": 1,
          "q": "There are two answers here, and neither answer ___ (be) right.",
          "a": "is",
          "opts": [],
          "ex": "neither + danh từ số ít + động từ số ít."
        },
        {
          "lv": 2,
          "q": "Neither of my roommates ___ the dishes. It's a silent war.",
          "a": "washes",
          "opts": [
            "doesn't wash",
            "don't wash",
            "washing"
          ],
          "ex": "neither đã phủ định → động từ khẳng định, chia số ít."
        },
        {
          "lv": 2,
          "q": "Either the manager or the assistants ___ wrong.",
          "a": "are",
          "opts": [
            "is",
            "was",
            "be"
          ],
          "ex": "Chia theo chủ ngữ gần nhất: the assistants → are."
        },
        {
          "lv": 2,
          "q": "Neither the students nor the teacher ___ awake at 7 a.m.",
          "a": "is",
          "opts": [
            "are",
            "were",
            "be"
          ],
          "ex": "Chia theo chủ ngữ gần nhất: the teacher → is."
        },
        {
          "lv": 2,
          "q": "I invited two people, but I don't really know ___ of them.",
          "a": "either",
          "opts": [
            "neither",
            "none",
            "no"
          ],
          "ex": "Câu đã có don't → dùng either, tránh phủ định kép."
        },
        {
          "lv": 2,
          "q": "I have three alarm clocks, and ___ of them wakes me up.",
          "a": "none",
          "opts": [
            "neither",
            "both",
            "either"
          ],
          "ex": "Từ ba trở lên → none, không dùng neither."
        },
        {
          "lv": 2,
          "q": "___ of the three buses goes to the airport, so just take the first one.",
          "a": "Any",
          "opts": [
            "Either",
            "Both",
            "Neither"
          ],
          "ex": "Từ ba trở lên → any, không dùng either."
        },
        {
          "lv": 2,
          "q": "He is both handsome ___. Sadly, he knows it.",
          "a": "and funny",
          "opts": [
            "or funny",
            "and a funny man",
            "nor funny"
          ],
          "ex": "both ... and nối hai phần cùng loại: tính từ với tính từ."
        },
        {
          "lv": 2,
          "q": "Both ___ us forgot our anniversary, so technically it's a draw.",
          "a": "of",
          "opts": [],
          "ex": "Trước đại từ không bỏ được of: both of us."
        },
        {
          "lv": 2,
          "q": "You can ___ work late tonight or come in on Sunday. Your choice, says my boss.",
          "a": "either",
          "opts": [
            "both",
            "neither",
            "any"
          ],
          "ex": "either + động từ ... or + động từ."
        },
        {
          "lv": 3,
          "q": "A: I don't like Mondays. — B: ___. And I'm the boss.",
          "a": "Neither do I",
          "opts": [
            "Neither I do",
            "So do I",
            "Either do I"
          ],
          "ex": "Neither + trợ động từ + chủ ngữ (có đảo ngữ)."
        },
        {
          "lv": 3,
          "q": "A: Did your parents like him? — B: ___ of them said a word all dinner. You tell me.",
          "a": "Neither",
          "opts": [
            "Both",
            "Either",
            "Every"
          ],
          "ex": "Bố và mẹ, không ai nói gì → neither of them."
        },
        {
          "lv": 3,
          "q": "A: Tea or coffee? — B: ___, thanks. I've had four cups already and my hands are shaking.",
          "a": "Neither",
          "opts": [
            "Either",
            "Both",
            "All"
          ],
          "ex": "Từ chối cả hai → neither."
        },
        {
          "lv": 3,
          "q": "A: Rice or noodles? — B: ___ is fine. I'm too hungry to have opinions.",
          "a": "Either",
          "opts": [
            "Both",
            "Neither",
            "All"
          ],
          "ex": "Cái nào cũng được + động từ số ít (is) → either."
        },
        {
          "lv": 3,
          "q": "A: I've never been to Da Lat. — B: ___ have I. Shall we call in sick?",
          "a": "Neither",
          "opts": [
            "Either",
            "So",
            "Both"
          ],
          "ex": "never mang nghĩa phủ định → Neither have I."
        },
        {
          "lv": 3,
          "q": "Câu nào đúng? ___",
          "a": "Neither of them knows the password.",
          "opts": [
            "Neither of them doesn't know the password.",
            "Neither them knows the password.",
            "Either of them don't know the password."
          ],
          "ex": "neither of + đại từ, động từ khẳng định, chia số ít."
        },
        {
          "lv": 3,
          "q": "My job is ___ easy ___ well paid, but at least the chairs are nice.",
          "a": "neither / nor",
          "opts": [
            "either / or",
            "both / and",
            "neither / or"
          ],
          "ex": "“but at least” → hai điều trước đều không có: neither ... nor."
        },
        {
          "lv": 3,
          "q": "A: I didn't sleep last night. — B: ___ (cũng vậy). The neighbours were singing again.",
          "a": "Neither did I/Me neither/Nor did I",
          "opts": [],
          "ex": "didn't → Neither did I. Nói thân mật: Me neither."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "Both of my parents work in a bank.",
          "vi": "Cả bố và mẹ mình đều làm ở ngân hàng."
        },
        {
          "lv": 1,
          "en": "Either day is fine with me.",
          "vi": "Ngày nào trong hai ngày mình cũng được."
        },
        {
          "lv": 1,
          "en": "I like both tea and coffee.",
          "vi": "Mình thích cả trà lẫn cà phê."
        },
        {
          "lv": 1,
          "en": "Neither of us can cook.",
          "vi": "Cả hai đứa mình đều không biết nấu ăn."
        },
        {
          "lv": 1,
          "en": "You can pay either by card or in cash.",
          "vi": "Bạn trả bằng thẻ hoặc tiền mặt đều được."
        },
        {
          "lv": 1,
          "en": "I don't like spicy food either.",
          "vi": "Mình cũng không thích đồ cay."
        },
        {
          "lv": 3,
          "en": "Neither my boss nor my alarm clock understands how tired I am.",
          "vi": "Cả sếp lẫn đồng hồ báo thức đều không hiểu mình mệt cỡ nào."
        },
        {
          "lv": 3,
          "en": "Both my salary and my motivation disappear before the end of the month.",
          "vi": "Cả lương lẫn động lực của mình đều biến mất trước cuối tháng."
        },
        {
          "lv": 3,
          "en": "We can either order food or pretend that we enjoy cooking.",
          "vi": "Mình có thể đặt đồ ăn, hoặc giả vờ là tụi mình thích nấu nướng."
        },
        {
          "lv": 3,
          "en": "I don't want to get up early, and neither does my dog.",
          "vi": "Mình không muốn dậy sớm, con chó nhà mình cũng không."
        },
        {
          "lv": 3,
          "en": "Two people asked about my love life today, and neither of them got an answer.",
          "vi": "Hôm nay có hai người hỏi chuyện tình cảm của mình, và không ai nhận được câu trả lời."
        },
        {
          "lv": 3,
          "en": "Both of these apartments are lovely, but I can't afford either of them.",
          "vi": "Cả hai căn hộ này đều đẹp, mà mình chẳng thuê nổi căn nào."
        }
      ]
    },
    {
      "id": "np12",
      "date": "2026-12-10",
      "title": "NP12 - So / such / too / enough",
      "level": "B1",
      "grammar": {
        "t": "NP12 - So / such / too / enough",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  "Cả bốn từ đều nói về MỨC ĐỘ",
                  "so = rất, đến mức (nhấn mạnh, đi với tính từ / trạng từ)",
                  "such = rất, nhưng đi với DANH TỪ",
                  "too = quá mức cần thiết (mang nghĩa tiêu cực)",
                  "enough = đủ",
                  {
                    "t": "Hai cấu trúc kết quả hay gặp:",
                    "c": [
                      "so / such ... that = đến mức mà",
                      "too / enough ... to = quá / đủ để làm gì"
                    ]
                  }
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  "so = rất, “quá trời”, nói theo cảm xúc",
                  "such = giống so nhưng câu có danh từ",
                  "too = quá, vượt mức nên gây vấn đề",
                  "enough = vừa đủ, không thiếu",
                  "Mẹo nhớ: too = quá nên KHÔNG ổn. enough = đủ nên ổn"
                ]
              },
              {
                "t": "2.3. Vì sao phải phân biệt?",
                "c": [
                  {
                    "t": "Cả bốn đều dịch ra “rất / quá / đủ” nên dễ lẫn:",
                    "c": [
                      "so với such",
                      "too với very"
                    ]
                  },
                  {
                    "t": "Mỗi từ đứng ở một chỗ khác nhau trong câu:",
                    "c": [
                      "so + tính từ: so long",
                      "such + a / an + tính từ + danh từ: such a long flight",
                      "too + tính từ: too long",
                      "tính từ + enough: long enough"
                    ]
                  },
                  "Lỗi hay gặp nhất là dịch thẳng “quá” thành too, trong khi “đẹp quá!” thực ra là so"
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại bài tính từ, trạng từ (NP10): so / too đi với tính từ và trạng từ, enough đứng SAU chúng",
                  "Nhớ lại bài mạo từ: such a / such an đứng trước tính từ",
                  {
                    "t": "Nhớ lại bài danh từ đếm được:",
                    "c": [
                      "such + danh từ số nhiều: such nice people",
                      "such + danh từ không đếm được: such good weather"
                    ]
                  },
                  "Nhớ lại bài NP11: either ở cuối câu phủ định = cũng không. Còn too ở cuối câu khẳng định = cũng"
                ]
              }
            ]
          },
          {
            "t": "SO (rất, đến mức)",
            "c": [
              {
                "t": "3.1. Công thức",
                "c": [
                  "so + tính từ: so tired",
                  "so + trạng từ: so quickly",
                  {
                    "t": "so + lượng từ + danh từ:",
                    "c": [
                      "so many + danh từ đếm được số nhiều: so many students",
                      "so much + danh từ không đếm được: so much traffic"
                    ]
                  },
                  "so + tính từ / trạng từ + that + mệnh đề (kết quả): The simulator was so hard that I felt exhausted."
                ]
              },
              {
                "t": "3.2. Khi nào dùng?",
                "c": [
                  "so = rất, nhấn mạnh cảm xúc (thân mật)",
                  "so ... that = đến mức mà (nguyên nhân → kết quả)",
                  "so KHÔNG đi trực tiếp với danh từ, trừ khi có many / much / few / little",
                  "that có thể bỏ khi nói: so tired (that) I fell asleep"
                ]
              },
              {
                "t": "3.3. Ví dụ",
                "c": [
                  "I’m so tired after the flight. (Mình mệt quá sau chuyến bay.)",
                  "The instructor talks so fast that I can’t follow. (Thầy nói nhanh đến mức mình không theo kịp.)",
                  "There are so many mosquitoes in the dorm. (Ký túc xá muỗi nhiều quá.)",
                  "I miss home so much. (Mình nhớ nhà quá.)"
                ]
              },
              {
                "t": "3.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “rất / quá / đến mức” + tính từ → so",
                  "Sau chỗ trống là tính từ hoặc trạng từ, không có danh từ → so",
                  "Có that + mệnh đề kết quả → so ... that"
                ]
              },
              {
                "t": "3.5. Dùng trong Speaking",
                "c": [
                  "It’s so humid today.",
                  "I was so nervous that I forgot the checklist.",
                  "There’s so much to learn."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "so that = để mà (mục đích), KHÁC so ... that:",
                    "c": [
                      "I study hard so that I can pass the exam."
                    ]
                  }
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "many / much / few / little là lượng từ nên so đứng trước được: so many students"
                ]
              }
            ]
          },
          {
            "t": "SUCH (rất, đi với danh từ)",
            "c": [
              {
                "t": "4.1. Công thức",
                "c": [
                  "such + a / an + tính từ + danh từ số ít: such a long flight",
                  "such + tính từ + danh từ số nhiều: such nice people",
                  "such + tính từ + danh từ không đếm được: such good weather",
                  "such + a / an + danh từ (không tính từ): such a pity",
                  "such + cụm danh từ + that + mệnh đề (kết quả): It was such a hard exam that nobody passed."
                ]
              },
              {
                "t": "4.2. Khi nào dùng?",
                "c": [
                  "such = rất, nhưng đi với cả CỤM DANH TỪ",
                  "such ... that = đến mức mà (nguyên nhân → kết quả)",
                  "Nhớ lại bài mạo từ: a / an đứng SAU such, và TRƯỚC tính từ"
                ]
              },
              {
                "t": "4.3. Ví dụ",
                "c": [
                  "It’s such a long flight. (Chuyến bay dài ghê.)",
                  "They’re such kind people. (Họ tốt bụng ghê.)",
                  "It was such a hot day that we stopped the lesson. (Hôm đó nóng đến mức tụi mình dừng buổi học.)",
                  "We have such good weather here. (Ở đây thời tiết đẹp ghê.)"
                ]
              },
              {
                "t": "4.4. Dấu hiệu nhận biết",
                "c": [
                  "Sau chỗ trống có DANH TỪ (có thể kèm tính từ) → such",
                  "Có a / an ngay sau từ cần điền → such a / such an",
                  "Có that + mệnh đề kết quả → such ... that"
                ]
              },
              {
                "t": "4.5. Dùng trong Speaking",
                "c": [
                  "It’s such a long way from Saigon.",
                  "He’s such a good instructor.",
                  "We had such a busy week that I forgot to call home."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "such as = chẳng hạn như (KHÁC such):",
                    "c": [
                      "I like tropical fruits such as mangoes."
                    ]
                  }
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  {
                    "t": "such a + danh từ không cần tính từ khi danh từ đã mang sắc thái mạnh:",
                    "c": [
                      "such a pity",
                      "such a shame"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "TOO (quá mức)",
            "c": [
              {
                "t": "5.1. Công thức",
                "c": [
                  "too + tính từ: too hot",
                  "too + trạng từ: too fast",
                  {
                    "t": "too + tính từ + to + V: quá ... để làm gì",
                    "c": [
                      "too hot to drink",
                      {
                        "t": "Không lặp lại tân ngữ ở cuối: The coffee is too hot to drink it (SAI) → too hot to drink",
                        "k": "tip"
                      }
                    ]
                  },
                  {
                    "t": "too + tính từ + for + người + to + V: quá ... đối với ai để làm gì",
                    "c": [
                      "too fast for me to follow"
                    ]
                  },
                  {
                    "t": "Trước danh từ phải có many / much: too many + đếm được (too many cars), too much + không đếm được (too much sugar)",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "5.2. Khi nào dùng?",
                "c": [
                  "too = quá mức cần thiết, nên gây vấn đề",
                  "too ... to = quá ... nên KHÔNG làm được",
                  "too đã mang nghĩa phủ định ngầm nên KHÔNG thêm not",
                  {
                    "t": "not đặt trước too thì được, nhưng nghĩa khác: It’s not too hot to fly = không quá nóng, vẫn bay được",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "5.3. Ví dụ",
                "c": [
                  "The coffee is too hot to drink. (Cà phê nóng quá, uống không được.)",
                  "It’s too humid to fly today. (Hôm nay ẩm quá, không bay được.)",
                  "The lesson was too fast for me to follow. (Buổi học nhanh quá, mình không theo kịp.)",
                  "I was too tired to cook. (Mình mệt quá nên không nấu nổi.)"
                ]
              },
              {
                "t": "5.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “quá ... nên không ...” / “quá ... để ...” → too ... to",
                  "Có to + động từ sau tính từ, và ý là không làm được → too ... to",
                  "Nghĩa tiêu cực, vượt mức → too"
                ]
              },
              {
                "t": "5.5. Dùng trong Speaking",
                "c": [
                  "It’s too hot to study in the afternoon.",
                  "I’m too tired to talk right now.",
                  "That’s too good to be true."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "too ở cuối câu khẳng định = cũng (nhớ lại NP11: câu phủ định dùng either):",
                    "c": [
                      "I miss home too.",
                      "I don’t like the heat either."
                    ]
                  }
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "Bỏ for + người khi nói chung chung: It’s too late to change."
                ]
              }
            ]
          },
          {
            "t": "ENOUGH (đủ)",
            "c": [
              {
                "t": "6.1. Công thức",
                "c": [
                  "tính từ + enough: tall enough",
                  "trạng từ + enough: carefully enough",
                  "enough + danh từ: enough time",
                  {
                    "t": "tính từ + enough + to + V: đủ ... để làm gì",
                    "c": [
                      "old enough to fly"
                    ]
                  },
                  {
                    "t": "tính từ + enough + for + người + to + V: đủ ... đối với ai để làm gì",
                    "c": [
                      "easy enough for me to understand"
                    ]
                  },
                  "not + tính từ + enough + to + V: không đủ ... để làm gì"
                ]
              },
              {
                "t": "6.2. Khi nào dùng?",
                "c": [
                  "enough = đủ, không thiếu",
                  {
                    "t": "Vị trí của enough khác hẳn so, such, too:",
                    "c": [
                      "Đứng SAU tính từ / trạng từ",
                      "Đứng TRƯỚC danh từ"
                    ]
                  },
                  "enough ... to = đủ ... để làm gì"
                ]
              },
              {
                "t": "6.3. Ví dụ",
                "c": [
                  "He’s old enough to fly alone. (Anh ấy đủ tuổi để bay một mình.)",
                  "The runway is long enough for a safe landing. (Đường băng đủ dài để hạ cánh an toàn.)",
                  "Do we have enough time to finish? (Tụi mình có đủ thời gian để xong không?)",
                  "I’m not experienced enough to teach yet. (Mình chưa đủ kinh nghiệm để dạy.)"
                ]
              },
              {
                "t": "6.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “đủ” / “chưa đủ” → enough",
                  "Đứng sau tính từ → adj + enough. Đứng trước danh từ → enough + N",
                  "Có to + động từ theo sau → enough ... to"
                ]
              },
              {
                "t": "6.5. Dùng trong Speaking",
                "c": [
                  "My English is good enough to talk with the instructors.",
                  "Do we have enough time to eat before the briefing?",
                  "I’m not brave enough to try the spicy sambal."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "enough có thể đứng một mình như đại từ:",
                    "c": [
                      "That’s enough.",
                      "I’ve had enough."
                    ]
                  }
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "enough đôi khi đứng sau danh từ (time enough), nhưng ít gặp. Nói thì cứ dùng enough + danh từ"
                ]
              }
            ]
          },
          {
            "t": "PHÂN BIỆT CÁC CẶP DỄ NHẦM",
            "c": [
              {
                "t": "7.1. so / such",
                "c": [
                  {
                    "t": "so + tính từ / trạng từ (không có danh từ):",
                    "c": [
                      "so long",
                      "so fast"
                    ]
                  },
                  {
                    "t": "such + (a / an) + tính từ + DANH TỪ:",
                    "c": [
                      "such a long flight",
                      "such nice people"
                    ]
                  },
                  "Mẹo: có danh từ → such. Không có danh từ → so"
                ]
              },
              {
                "t": "7.2. too / very",
                "c": [
                  {
                    "t": "very = rất, mức cao nhưng VẪN ổn:",
                    "c": [
                      "It’s very hot, but I can study."
                    ]
                  },
                  {
                    "t": "too = quá, vượt mức nên KHÔNG ổn:",
                    "c": [
                      "It’s too hot to study."
                    ]
                  },
                  "Nhớ “quá nên không” là too. Chỉ “rất” thì dùng very"
                ]
              },
              {
                "t": "7.3. too / enough",
                "c": [
                  {
                    "t": "too + tính từ = quá, nên không làm được:",
                    "c": [
                      "He is too young to drive."
                    ]
                  },
                  {
                    "t": "not + tính từ (trái nghĩa) + enough = không đủ, nên cũng không làm được:",
                    "c": [
                      "He isn’t old enough to drive."
                    ]
                  },
                  "Hai câu trên cùng một ý, chỉ khác cách nói"
                ]
              },
              {
                "t": "7.4. so ... that / too ... to / enough ... to",
                "c": [
                  {
                    "t": "so ... that = đến mức mà (mệnh đề có chủ ngữ riêng):",
                    "c": [
                      "It was so hot that we couldn’t fly."
                    ]
                  },
                  {
                    "t": "too ... to = quá ... để (cùng chủ ngữ, không thêm not):",
                    "c": [
                      "It was too hot to fly.",
                      {
                        "t": "Khác chủ ngữ thì thêm for + người: It was too hot for us to fly.",
                        "k": "tip"
                      }
                    ]
                  },
                  {
                    "t": "enough ... to = đủ ... để:",
                    "c": [
                      "It was cool enough to fly."
                    ]
                  },
                  "Mẹo: that + mệnh đề → so / such. to + động từ → too / enough"
                ]
              },
              {
                "t": "7.5. Dùng trong Speaking",
                "c": [
                  "It’s too humid to run outside, so I’m going to the gym.",
                  "I’m not good enough at landing yet, but I’m improving.",
                  "It was such a long day that I fell asleep right away."
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "8.1. Nhầm so với such",
                "c": [
                  "It’s so a long flight (SAI) → It’s such a long flight",
                  "It’s so nice weather (SAI) → It’s such nice weather",
                  "The flight is such long (SAI) → The flight is so long"
                ]
              },
              {
                "t": "8.2. Thiếu a / an sau such",
                "c": [
                  "such long flight (SAI) → such a long flight"
                ]
              },
              {
                "t": "8.3. Nhầm very với too",
                "c": [
                  "It’s very hot to fly (SAI) → It’s too hot to fly"
                ]
              },
              {
                "t": "8.4. Đặt enough sai chỗ",
                "c": [
                  "enough tall (SAI) → tall enough",
                  "time enough to finish (ít gặp) → enough time to finish"
                ]
              },
              {
                "t": "8.5. Nhầm that với to",
                "c": [
                  "It was too hot that we couldn’t fly (SAI) → It was too hot to fly / It was so hot that we couldn’t fly",
                  "It was so hot to fly (SAI) → It was so hot that we couldn’t fly / It was too hot to fly"
                ]
              },
              {
                "t": "8.6. Thêm not vào too ... to",
                "c": [
                  "too ... to đã mang nghĩa không làm được: I was too tired to cook (KHÔNG thêm not)"
                ]
              },
              {
                "t": "8.7. Không dịch thẳng từ tiếng Việt",
                "c": [
                  "“Đẹp quá!” → It’s so beautiful! (KHÔNG phải too beautiful)",
                  "“Quá đắt (nên không mua)” → It’s too expensive",
                  "“Chưa đủ” → not enough",
                  "“Quá” chỉ là too khi nghĩa là vượt mức, gây vấn đề"
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "Khen thì dùng so, không dùng too: Your baby is so cute! (đừng dịch chữ “quá” thành too)",
              "Đừng nói so much trước tính từ: I’m so much tired (SAI) → I’m so tired",
              "enough đọc là /ɪˈnʌf/, chữ “gh” đọc thành /f/",
              "such a nói nối liền: such a → /ˈsʌtʃə/",
              "Từ chối nhẹ nhàng: I’m not hungry enough for dessert. / That’s enough for me, thanks."
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "I'm ___ tired today. Please don't ask me to think.",
          "a": "so",
          "opts": [
            "such",
            "enough",
            "such a"
          ],
          "ex": "so + tính từ (không có danh từ)."
        },
        {
          "lv": 1,
          "q": "It was ___ long day.",
          "a": "such a",
          "opts": [
            "so",
            "such",
            "too"
          ],
          "ex": "such + a / an + tính từ + danh từ số ít."
        },
        {
          "lv": 1,
          "q": "My neighbours are ___ kind people. They even like my singing.",
          "a": "such",
          "opts": [
            "so",
            "such a",
            "too"
          ],
          "ex": "such + tính từ + danh từ số nhiều (không có a)."
        },
        {
          "lv": 1,
          "q": "This coffee is ___ hot to drink.",
          "a": "too",
          "opts": [
            "so",
            "such",
            "enough"
          ],
          "ex": "too + tính từ + to V = quá ... nên không làm được."
        },
        {
          "lv": 1,
          "q": "I'm not tall ___ to reach the top shelf.",
          "a": "enough",
          "opts": [
            "too",
            "so",
            "such"
          ],
          "ex": "tính từ + enough + to V."
        },
        {
          "lv": 1,
          "q": "We don't have ___ time for breakfast.",
          "a": "enough",
          "opts": [
            "so",
            "too",
            "such"
          ],
          "ex": "enough + danh từ."
        },
        {
          "lv": 1,
          "q": "There are ___ people in this lift.",
          "a": "so many",
          "opts": [
            "so much",
            "such a",
            "such many"
          ],
          "ex": "people đếm được, số nhiều → so many."
        },
        {
          "lv": 1,
          "q": "I have ___ work this week that I've forgotten what my sofa feels like.",
          "a": "so much",
          "opts": [
            "so many",
            "such a",
            "so"
          ],
          "ex": "work không đếm được → so much."
        },
        {
          "lv": 1,
          "q": "We had ___ good weather in Nha Trang.",
          "a": "such",
          "opts": [
            "so",
            "such a",
            "too"
          ],
          "ex": "weather không đếm được → such + tính từ + danh từ, không có a."
        },
        {
          "lv": 1,
          "q": "He speaks ___ fast that I only understand “hello”.",
          "a": "so",
          "opts": [
            "such",
            "too",
            "enough"
          ],
          "ex": "so + trạng từ + that + kết quả."
        },
        {
          "lv": 1,
          "q": "It's ___ a pity you can't come.",
          "a": "such",
          "opts": [
            "so",
            "too",
            "very"
          ],
          "ex": "such a pity = tiếc ghê."
        },
        {
          "lv": 1,
          "q": "Wow, this dress is ___ beautiful! I love it.",
          "a": "so",
          "opts": [
            "such",
            "enough",
            "such a"
          ],
          "ex": "Khen → so + tính từ, không dùng too."
        },
        {
          "lv": 1,
          "q": "The box is ___ heavy for me to carry, so it lives in the hallway now.",
          "a": "too",
          "opts": [],
          "ex": "too + tính từ + for + người + to V."
        },
        {
          "lv": 1,
          "q": "My English is good ___ to order food, but not to argue.",
          "a": "enough",
          "opts": [],
          "ex": "tính từ + enough + to V."
        },
        {
          "lv": 2,
          "q": "The bag was ___ expensive that I just took a photo of it.",
          "a": "so",
          "opts": [
            "too",
            "such",
            "very"
          ],
          "ex": "Có that + kết quả → so ... that."
        },
        {
          "lv": 2,
          "q": "It was ___ boring film that I paid more attention to the popcorn.",
          "a": "such a",
          "opts": [
            "so",
            "such",
            "too"
          ],
          "ex": "Có danh từ đếm được số ít (film) → such a ... that."
        },
        {
          "lv": 2,
          "q": "The teacher speaks too fast ___.",
          "a": "for me to follow",
          "opts": [
            "that I can't follow",
            "for me follow",
            "to me follow"
          ],
          "ex": "too + trạng từ + for + người + to V."
        },
        {
          "lv": 2,
          "q": "He's only sixteen, so he isn't ___ to sign the contract.",
          "a": "old enough",
          "opts": [
            "enough old",
            "too old",
            "so old"
          ],
          "ex": "enough đứng sau tính từ."
        },
        {
          "lv": 2,
          "q": "There's ___ sugar in this milk tea. My teeth are filing a complaint.",
          "a": "too much",
          "opts": [
            "too many",
            "too",
            "much too"
          ],
          "ex": "sugar không đếm được → too much."
        },
        {
          "lv": 2,
          "q": "I have ___ problems of my own to worry about his haircut.",
          "a": "too many",
          "opts": [
            "too much",
            "too",
            "so much"
          ],
          "ex": "problems đếm được → too many."
        },
        {
          "lv": 2,
          "q": "I'm saving money ___ I can travel to Da Lat.",
          "a": "so that",
          "opts": [
            "such that",
            "too",
            "enough"
          ],
          "ex": "so that = để mà (mục đích), khác so ... that."
        },
        {
          "lv": 2,
          "q": "I've worked here ___ to know that a “quick meeting” is never quick.",
          "a": "long enough",
          "opts": [
            "enough long",
            "so long",
            "such long"
          ],
          "ex": "long enough + to V = đủ lâu để ..."
        },
        {
          "lv": 2,
          "q": "It was cool enough ___ (walk) home, so we did.",
          "a": "to walk",
          "opts": [],
          "ex": "enough + to V."
        },
        {
          "lv": 3,
          "q": "A: Do you want to go running? — B: It's ___ hot to go outside, and I'm ___ lazy to find my shoes.",
          "a": "too / too",
          "opts": [
            "so / such",
            "such / so",
            "enough / too"
          ],
          "ex": "Hai vế đều là too + tính từ + to V."
        },
        {
          "lv": 3,
          "q": "“He is too young to drive.” = ___",
          "a": "He isn't old enough to drive.",
          "opts": [
            "He is old enough to drive.",
            "He isn't young enough to drive.",
            "He is so young that he can drive."
          ],
          "ex": "too + tính từ = not + tính từ trái nghĩa + enough."
        },
        {
          "lv": 3,
          "q": "A: Why didn't you reply? — B: Sorry, I had ___ busy day ___ I forgot I owned a phone.",
          "a": "such a / that",
          "opts": [
            "so / that",
            "such / that",
            "such a / to"
          ],
          "ex": "such a + tính từ + danh từ + that + kết quả."
        },
        {
          "lv": 3,
          "q": "A: I miss home. — B: I do, ___. Mostly the food.",
          "a": "too",
          "opts": [
            "either",
            "so",
            "enough"
          ],
          "ex": "“Cũng” trong câu khẳng định → too."
        },
        {
          "lv": 3,
          "q": "A: I don't like the heat. — B: I don't, ___. Why do we live here?",
          "a": "either",
          "opts": [
            "too",
            "so",
            "enough"
          ],
          "ex": "“Cũng không” trong câu phủ định → either."
        },
        {
          "lv": 3,
          "q": "A: Did you buy the apartment? — B: Buy it? I'm not ___ to even look at it.",
          "a": "rich enough",
          "opts": [
            "enough rich",
            "so rich",
            "such rich"
          ],
          "ex": "not + tính từ + enough + to V."
        },
        {
          "lv": 3,
          "q": "Câu nào đúng? ___",
          "a": "It was so hot that we stayed inside.",
          "opts": [
            "It was too hot that we stayed inside.",
            "It was such hot that we stayed inside.",
            "It was enough hot that we stayed inside."
          ],
          "ex": "that + mệnh đề đi với so / such, không đi với too / enough."
        },
        {
          "lv": 3,
          "q": "A: Why are you still single? — B: I'm ___ to go on dates. Also, I really like my sofa.",
          "a": "too busy",
          "opts": [
            "so busy",
            "busy too",
            "such busy"
          ],
          "ex": "Có to V, ý là không làm được → too ... to."
        },
        {
          "lv": 3,
          "q": "A: Is the soup OK? — B: It's ___ salty, but I can still eat it.",
          "a": "very",
          "opts": [
            "such",
            "enough",
            "too much"
          ],
          "ex": "very = rất nhưng vẫn ổn; too much không đi với tính từ."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "It's so hot today.",
          "vi": "Hôm nay nóng quá."
        },
        {
          "lv": 1,
          "en": "This coffee is too hot to drink.",
          "vi": "Cà phê này nóng quá, chưa uống được."
        },
        {
          "lv": 1,
          "en": "We don't have enough time.",
          "vi": "Tụi mình không đủ thời gian."
        },
        {
          "lv": 1,
          "en": "It was such a long day.",
          "vi": "Hôm nay đúng là một ngày dài."
        },
        {
          "lv": 1,
          "en": "There are so many people here.",
          "vi": "Ở đây đông người quá."
        },
        {
          "lv": 1,
          "en": "I'm not hungry enough to eat all of this.",
          "vi": "Mình không đủ đói để ăn hết chỗ này."
        },
        {
          "lv": 3,
          "en": "I was so tired that I fell asleep on the bus and missed my stop.",
          "vi": "Mình mệt đến mức ngủ quên trên xe buýt và lỡ trạm."
        },
        {
          "lv": 3,
          "en": "It was such a boring meeting that I started planning my retirement.",
          "vi": "Cuộc họp chán đến mức mình bắt đầu lên kế hoạch nghỉ hưu."
        },
        {
          "lv": 3,
          "en": "My salary is big enough to pay the rent, but too small to enjoy the weekend.",
          "vi": "Lương mình đủ trả tiền nhà, nhưng ít quá nên không tận hưởng nổi cuối tuần."
        },
        {
          "lv": 3,
          "en": "This apartment is too expensive for me to rent on my own.",
          "vi": "Căn hộ này đắt quá, mình không thuê một mình nổi."
        },
        {
          "lv": 3,
          "en": "I'm old enough to get married, according to every aunt in my family.",
          "vi": "Theo lời tất cả các cô dì trong nhà thì mình đủ tuổi lập gia đình rồi."
        },
        {
          "lv": 3,
          "en": "I have so much work that even my coffee is tired.",
          "vi": "Mình nhiều việc đến mức ly cà phê của mình cũng thấy mệt."
        }
      ]
    },
    {
      "id": "np13",
      "date": "2026-12-14",
      "title": "NP13 - Động từ khuyết thiếu (can, could, may, might, should, must, have to)",
      "level": "B1",
      "grammar": {
        "t": "NP13 - Động từ khuyết thiếu (can, could, may, might, should, must, have to)",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  {
                    "t": "Động từ khuyết thiếu (modal verbs) = động từ đứng trước động từ chính để thêm sắc thái:",
                    "c": [
                      "khả năng",
                      "xin phép",
                      "lời khuyên",
                      "bắt buộc",
                      "dự đoán"
                    ]
                  },
                  {
                    "t": "Các nhóm trong bài:",
                    "c": [
                      "can / could",
                      "may / might",
                      "should / ought to",
                      "must / have to / need to",
                      "would / shall"
                    ]
                  },
                  {
                    "t": "Ba đặc điểm chung của modal:",
                    "c": [
                      "KHÔNG thêm “-s” ở ngôi thứ ba: She can swim",
                      "Động từ theo sau là nguyên mẫu KHÔNG có to: can go",
                      "Phủ định thêm not trực tiếp, nghi vấn đảo lên trước chủ ngữ: Can I ...? / I can’t ..."
                    ]
                  },
                  "Ba cụm ought to, have to, need to là bán modal: có to và (have to, need to) dùng do trong phủ định, nghi vấn"
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  "Modal = “gia vị” thêm thái động của người nói lên động từ chính",
                  "can = làm được / được phép",
                  "may / might = có lẽ",
                  "should = nên",
                  "must = phải, hoặc chắc là",
                  "would / shall = lịch sự, đề nghị",
                  "Mẹo nhớ: could / might / would là bản “mềm” và lịch sự hơn của can / may / will"
                ]
              },
              {
                "t": "2.3. Vì sao phải phân biệt?",
                "c": [
                  {
                    "t": "Cùng một câu, đổi modal là đổi hẳn nghĩa:",
                    "c": [
                      "You must go = bạn phải đi",
                      "You should go = bạn nên đi",
                      "You may go = bạn được phép đi"
                    ]
                  },
                  "Tiếng Việt dùng các chữ “phải / nên / có thể / được” rất nhiều nghĩa, tiếng Anh phải chọn đúng modal theo ý",
                  "Lỗi kinh điển: mustn’t và don’t have to có nghĩa trái ngược nhau (xem mục 8)"
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại bài đuôi s / es: modal KHÔNG thêm “-s” (She can, KHÔNG phải She cans)",
                  "Nhớ lại bài hiện tại đơn: have to lại chia theo ngôi (He has to go), còn must thì không",
                  "Nhớ lại bài NP12: too ... to nghĩa là quá nên KHÔNG thể, gần với can’t"
                ]
              }
            ]
          },
          {
            "t": "CAN / COULD (làm được, xin phép)",
            "c": [
              {
                "t": "3.1. Công thức",
                "c": [
                  "(+) S + can / could + V",
                  "(-) S + can’t / cannot / couldn’t + V",
                  "(?) Can / Could + S + V?",
                  "Động từ theo sau là nguyên mẫu, KHÔNG có to: can fly",
                  "could = quá khứ của can khi nói về khả năng chung: I could swim when I was five."
                ]
              },
              {
                "t": "3.2. Khi nào dùng?",
                "c": [
                  "can = khả năng, làm được: I can fly a small plane.",
                  "can = xin phép, cho phép (thân mật): Can I sit here?",
                  "could = khả năng chung trong quá khứ: I could run 5 km easily.",
                  "could = nhờ vả hay xin phép lịch sự hơn can: Could you open the window?",
                  "could = có thể xảy ra (khả năng thấp hơn): It could rain later."
                ]
              },
              {
                "t": "3.3. Ví dụ",
                "c": [
                  "I can fly the trainer plane on my own now. (Giờ mình tự lái được chiếc máy bay tập rồi.)",
                  "Can I use your phone to call home? (Cho mình mượn điện thoại gọi về nhà được không?)",
                  "Could you speak a bit slower, please? (Thầy nói chậm hơn một chút được không ạ?)",
                  "I couldn’t sleep because of the heat. (Mình không ngủ được vì nóng.)"
                ]
              },
              {
                "t": "3.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “có thể / biết / làm được” → can",
                  "“Cho mình ... được không?” → Can / Could I ...?",
                  "“Bạn ... giúp mình được không?” → Can / Could you ...?",
                  "Mốc quá khứ chung + “hồi đó làm được” → could"
                ]
              },
              {
                "t": "3.5. Dùng trong Speaking",
                "c": [
                  "Can you help me with this checklist?",
                  "Could I ask you a question about the briefing?",
                  "I can’t sleep well here yet, but I’m getting used to it."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "can’t = không thể, hoặc không được phép tùy ngữ cảnh:",
                    "c": [
                      "I can’t fly in this storm.",
                      "You can’t park here."
                    ]
                  },
                  "cannot viết liền. can not (tách rời) rất hiếm"
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  {
                    "t": "Một việc đã làm được trong MỘT LẦN cụ thể ở quá khứ thì dùng was / were able to, KHÔNG dùng could:",
                    "c": [
                      "I was able to land smoothly yesterday."
                    ]
                  },
                  "Phủ định thì couldn’t dùng được: I couldn’t land yesterday."
                ]
              }
            ]
          },
          {
            "t": "MAY / MIGHT (có thể, có lẽ)",
            "c": [
              {
                "t": "4.1. Công thức",
                "c": [
                  "(+) S + may / might + V",
                  "(-) S + may not / might not + V",
                  "(?) May I + V? (xin phép, trang trọng)",
                  "Động từ theo sau là nguyên mẫu, KHÔNG có to: may go"
                ]
              },
              {
                "t": "4.2. Khi nào dùng?",
                "c": [
                  "may = có thể, khả năng khoảng một nửa: It may rain.",
                  "might = có thể, khả năng thấp hơn: It might rain, but I doubt it.",
                  "may = xin phép, cho phép (trang trọng): May I come in?",
                  "Cả hai nói về hiện tại hoặc tương lai, might KHÔNG phải quá khứ của may"
                ]
              },
              {
                "t": "4.3. Ví dụ",
                "c": [
                  "It may rain this afternoon, so we may not fly. (Chiều nay có thể mưa nên chắc tụi mình không bay.)",
                  "I might call home tonight if I’m not too tired. (Tối nay mình có thể gọi về nhà nếu không quá mệt.)",
                  "May I borrow your headset? (Cho mình mượn tai nghe được không ạ?)",
                  "He might be in the simulator room. (Có thể anh ấy đang ở phòng mô phỏng.)"
                ]
              },
              {
                "t": "4.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “có thể / có lẽ / biết đâu” (đoán, chưa chắc) → may / might",
                  "“Xin phép ... ạ” trang trọng → May I ...?",
                  "Đi kèm perhaps hoặc maybe: Maybe it may rain? không cần dùng cùng lúc, chỉ chọn một"
                ]
              },
              {
                "t": "4.5. Dùng trong Speaking",
                "c": [
                  "I might go to Bali this weekend if the weather is good.",
                  "It may take a few weeks to get used to the food.",
                  "May I ask a question?"
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "maybe và may be khác nhau:",
                    "c": [
                      "maybe (một từ) = có lẽ, đứng đầu câu: Maybe it will rain.",
                      "may be (hai từ) = modal + be: It may be true."
                    ]
                  }
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "might + xin phép rất trang trọng và hiếm (Might I ...?), nói thì dùng May I hoặc Could I"
                ]
              }
            ]
          },
          {
            "t": "SHOULD / OUGHT TO (nên)",
            "c": [
              {
                "t": "5.1. Công thức",
                "c": [
                  "(+) S + should / ought to + V",
                  "(-) S + shouldn’t / ought not to + V",
                  "(?) Should + S + V?",
                  "should + động từ nguyên mẫu, KHÔNG có to",
                  "ought to LUÔN có to"
                ]
              },
              {
                "t": "5.2. Khi nào dùng?",
                "c": [
                  "should = lời khuyên, ý kiến cá nhân: You should rest more.",
                  "should = điều hợp lý, đáng mong đợi: The flight should arrive at nine.",
                  "ought to = giống should nhưng nghe hơi trang trọng, nhấn đạo lý hơn",
                  "Hỏi xin lời khuyên: What should I do?"
                ]
              },
              {
                "t": "5.3. Ví dụ",
                "c": [
                  {
                    "t": "You should call your family more often. = Bạn nên gọi về nhà thường xuyên hơn. (bản gốc dịch You là “Mình”)",
                    "k": "fix"
                  },
                  "I shouldn’t skip breakfast before a flight. (Mình không nên bỏ bữa sáng trước giờ bay.)",
                  "We ought to check the weather first. (Tụi mình nên kiểm tra thời tiết trước.)",
                  "Should I tell the instructor about it? (Mình có nên nói với thầy về chuyện này không?)"
                ]
              },
              {
                "t": "5.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “nên / không nên / chắc là sẽ” → should",
                  "“Bạn thấy mình có nên ... không?” → Should I ...?",
                  "Đi kèm I think / I don’t think / In my opinion"
                ]
              },
              {
                "t": "5.5. Dùng trong Speaking",
                "c": [
                  "I think you should try the local food, it’s really good.",
                  "What should I do if I miss home too much?",
                  "You shouldn’t worry, it’s normal at the start."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "I think ... should: phủ định đặt ở mệnh đề đầu:",
                    "c": [
                      "I don’t think you should go. (ĐÚNG)",
                      "I think you shouldn’t go. (nghe lạ)",
                      {
                        "t": "I think you shouldn’t go không sai ngữ pháp, chỉ là người bản xứ hay nói I don’t think you should go hơn",
                        "k": "tip"
                      }
                    ]
                  },
                  "Hỏi lời khuyên lịch sự: Do you think I should ...?"
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "ought to ít dùng ở dạng phủ định và nghi vấn, nên nói thì ưu tiên should",
                  "should còn mang nghĩa “chắc là” khi nói dự đoán: He should be there by now."
                ]
              }
            ]
          },
          {
            "t": "MUST / HAVE TO / NEED TO (phải, cần)",
            "c": [
              {
                "t": "6.1. Công thức",
                "c": [
                  "(+) S + must + V",
                  "(+) S + have to / has to + V",
                  "(+) S + need to + V",
                  "(-) S + mustn’t + V",
                  "(-) S + don’t / doesn’t have to + V",
                  "(-) S + don’t / doesn’t need to + V",
                  "(?) Do / Does + S + have to / need to + V?",
                  "(?) Must + S + V? (rất trang trọng, ít dùng)",
                  "must là modal thật: không thêm s, không chia thì. have to và need to chia như động từ thường"
                ]
              },
              {
                "t": "6.2. Khi nào dùng?",
                "c": [
                  "must = bắt buộc từ chính người nói (cảm giác của mình): I must call my mom tonight.",
                  "must = suy đoán chắc chắn: You must be tired after the flight.",
                  "have to = bắt buộc từ quy định, hoàn cảnh bên ngoài: We have to wear a seatbelt.",
                  "need to = cần làm gì đó: I need to renew my visa."
                ]
              },
              {
                "t": "6.3. Ví dụ",
                "c": [
                  "I must remember to call home tonight. (Mình phải nhớ gọi về nhà tối nay.)",
                  "We have to pass the medical check before flying. (Tụi mình phải qua kiểm tra sức khỏe trước khi bay.)",
                  "You must be homesick, you’ve been quiet all day. (Chắc là nhớ nhà rồi, cả ngày nay im re.)",
                  "Do we have to wear uniforms at the airfield? (Ở sân bay tụi mình có phải mặc đồng phục không?)"
                ]
              },
              {
                "t": "6.4. Dấu hiệu nhận biết",
                "c": [
                  "Tiếng Việt là “phải” + do quy định, luật, nội quy → have to",
                  "“Phải” + do mình tự thấy cần → must",
                  "“Chắc chắn là / chắc là” → must be",
                  "“Cần phải / cần” → need to"
                ]
              },
              {
                "t": "6.5. Dùng trong Speaking",
                "c": [
                  "I have to get up at five tomorrow for the first flight.",
                  "You don’t have to come, it’s totally up to you.",
                  "I need to buy some more mosquito spray."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "must không có quá khứ riêng, quá khứ dùng had to: I had to wait for two hours.",
                  "Tương lai dùng will have to: I’ll have to move to a new dorm.",
                  "need to có hai kiểu: need to + V (động từ thường), need + V (modal, chỉ dùng phủ định, nghi vấn: You needn’t go.)"
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "Chắc chắn dự đoán chỉ dùng must, KHÔNG dùng have to: He must be at the airfield. (KHÔNG: He has to be ...)",
                  "Phủ định của must (suy đoán) là can’t, KHÔNG phải mustn’t: That can’t be true."
                ]
              }
            ]
          },
          {
            "t": "WOULD / SHALL (lịch sự, đề nghị)",
            "c": [
              {
                "t": "7.1. Công thức",
                "c": [
                  "(+) S + would + V",
                  "(?) Would you + V ...? / Would you like + N / to V?",
                  "(?) Shall I / we + V ...?",
                  "would và shall đều là modal thật: không thêm s, theo sau là động từ nguyên mẫu KHÔNG có to"
                ]
              },
              {
                "t": "7.2. Khi nào dùng?",
                "c": [
                  "would = nhờ vả lịch sự: Would you mind helping me?",
                  "would = mời, đề nghị lịch sự: Would you like some tea?",
                  "would = thói quen quá khứ: When I was little, I would visit my grandma every summer.",
                  {
                    "t": "would chỉ dùng cho hành động lặp lại. Trạng thái (live, have, be, know...) thì dùng used to: I used to live in Hue. (KHÔNG: I would live in Hue)",
                    "k": "tip"
                  },
                  "would = điều giả định (câu điều kiện): I would go home if I could.",
                  "shall = đề nghị, rủ rê (chỉ đi với I hoặc we): Shall we have lunch?",
                  "shall = hỏi ý kiến: What shall I wear?"
                ]
              },
              {
                "t": "7.3. Ví dụ",
                "c": [
                  "Would you like some water before we start? (Bạn có muốn uống nước trước khi tụi mình bắt đầu không?)",
                  "Would you mind closing the door? (Bạn đóng giúp mình cửa được không?)",
                  "Shall we go to the market after class? (Sau giờ học tụi mình đi chợ nhé?)",
                  "I would call my family every day if the signal were better. (Nếu sóng tốt hơn thì mình sẽ gọi về nhà mỗi ngày.)"
                ]
              },
              {
                "t": "7.4. Dấu hiệu nhận biết",
                "c": [
                  "“Bạn có muốn ... không?” lịch sự → Would you like ...?",
                  "“Bạn vui lòng ... được không?” → Would you mind ...? / Would you ...?",
                  "“Mình ... nhé?” (rủ, đề nghị) → Shall I / we ...?",
                  "Có if ở mệnh đề kia → would (điều giả định)",
                  {
                    "t": "Chỉ dùng would khi giả định không thật (If I had time, I would go). Việc có thể xảy ra thật thì dùng will: If it rains, I will stay home.",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "7.5. Dùng trong Speaking",
                "c": [
                  "Would you like to join us for dinner?",
                  "Shall we start with the pre-flight checklist?",
                  "I’d love to, but I have a lesson tomorrow."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "‘d là viết tắt của would hoặc had, nhìn động từ theo sau để biết: I’d go (would go) / I’d gone (had gone)",
                  "Would you mind + V-ing: Would you mind waiting a minute?"
                ]
              },
              {
                "t": "Ghi chú",
                "c": [
                  "shall ngày nay chủ yếu xuất hiện trong lời đề nghị Shall I / we ...? hoặc văn bản pháp lý",
                  "Nói thường ngày dùng Should we ...? hoặc Let’s ... thay vì Shall we ... cũng được"
                ]
              }
            ]
          },
          {
            "t": "PHÂN BIỆT CÁC CẶP DỄ NHẦM",
            "c": [
              {
                "t": "8.1. MUST vs HAVE TO",
                "c": [
                  {
                    "t": "must",
                    "c": [
                      "Nghĩa: phải, do chính người nói cảm thấy cần",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "I must study harder. (Mình phải học chăm hơn, tự mình thấy vậy.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "have to",
                    "c": [
                      "Nghĩa: phải, do quy định hoặc hoàn cảnh bên ngoài",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "I have to wear a headset in the cockpit. (Quy định bắt đeo.)"
                        ]
                      }
                    ]
                  },
                  "Mẹo nhớ: must = “trong lòng mình bảo phải”, have to = “người ngoài bảo phải”",
                  "Quá khứ và tương lai: must không có, dùng had to / will have to"
                ]
              },
              {
                "t": "8.2. MUSTN’T vs DON’T HAVE TO",
                "c": [
                  {
                    "t": "mustn’t",
                    "c": [
                      "Nghĩa: CẤM, không được phép",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "You mustn’t smoke near the fuel tank. (Cấm hút thuốc gần bình xăng.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "don’t have to",
                    "c": [
                      "Nghĩa: KHÔNG CẦN, muốn làm thì làm",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "You don’t have to come early. (Không cần đến sớm, đến cũng được.)"
                        ]
                      }
                    ]
                  },
                  "Mẹo nhớ: mustn’t = đèn đỏ (cấm), don’t have to = đèn xanh nhưng không bắt buộc"
                ]
              },
              {
                "t": "8.3. CAN’T vs MUSTN’T",
                "c": [
                  {
                    "t": "can’t",
                    "c": [
                      "Nghĩa: không thể (khả năng) hoặc không được phép (quy định chung)",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "You can’t park here. (Chỗ này không đậu được.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "mustn’t",
                    "c": [
                      "Nghĩa: cấm, nhấn mạnh quy định hay lời cảnh báo",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "You mustn’t tell anyone. (Tuyệt đối không được nói với ai.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Suy đoán chắc chắn là không: dùng can’t, KHÔNG dùng mustn’t",
                    "c": [
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "He can’t be at home, his lights are off. (Anh ấy chắc chắn không ở nhà.)"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "t": "8.4. CAN vs COULD vs MAY (xin phép)",
                "c": [
                  {
                    "t": "can",
                    "c": [
                      "Nghĩa: xin phép thân mật",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "Can I sit here? (Mình ngồi đây được không?)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "could",
                    "c": [
                      "Nghĩa: xin phép lịch sự hơn",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "Could I borrow your pen? (Cho mình mượn bút được không ạ?)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "may",
                    "c": [
                      "Nghĩa: xin phép trang trọng nhất",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "May I come in? (Cho phép tôi vào ạ?)"
                        ]
                      }
                    ]
                  },
                  "Mẹo nhớ: can < could < may, càng về sau càng trang trọng"
                ]
              },
              {
                "t": "8.5. SHOULD vs MUST",
                "c": [
                  {
                    "t": "should",
                    "c": [
                      "Nghĩa: nên, lời khuyên (không làm cũng không sao)",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "You should sleep earlier. (Nên ngủ sớm hơn.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "must",
                    "c": [
                      "Nghĩa: phải, bắt buộc hoặc rất cần",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "You must sleep before the exam flight. (Phải ngủ trước chuyến bay thi.)"
                        ]
                      }
                    ]
                  },
                  "Mẹo nhớ: should = bạn bè khuyên, must = thầy / luật yêu cầu"
                ]
              },
              {
                "t": "8.6. MAY vs MIGHT (khả năng)",
                "c": [
                  {
                    "t": "may",
                    "c": [
                      "Nghĩa: có thể, khả năng khoảng 50%",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "It may rain tonight. (Tối nay có thể mưa.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "might",
                    "c": [
                      "Nghĩa: có thể, khả năng thấp hơn",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "It might rain, but the sky is clear. (Có thể mưa nhưng trời đang quang.)"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "t": "8.7. NEED TO vs NEEDN’T vs DON’T NEED TO",
                "c": [
                  {
                    "t": "need to",
                    "c": [
                      "Nghĩa: cần phải làm",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "I need to study tonight. (Tối nay mình cần học.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "needn’t / don’t need to",
                    "c": [
                      "Nghĩa: không cần",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "You needn’t wait for me. (Không cần chờ mình đâu.)"
                        ]
                      }
                    ]
                  },
                  "needn’t (modal) + V thường dùng văn viết Anh Anh. don’t need to dùng phổ biến hơn khi nói"
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "9.1. Thêm “to” sau modal",
                "c": [
                  "I can to swim (SAI) → I can swim",
                  "She must to go (SAI) → She must go",
                  "Ngoại lệ: ought to, have to, need to vốn đã có to"
                ]
              },
              {
                "t": "9.2. Thêm “-s” cho modal ở ngôi thứ ba",
                "c": [
                  "He cans fly (SAI) → He can fly",
                  "She musts study (SAI) → She must study",
                  "Ngoại lệ: have to chia theo ngôi: He has to go"
                ]
              },
              {
                "t": "9.3. Chia thì sau modal",
                "c": [
                  "She can goes (SAI) → She can go",
                  "You should to rest (SAI) → You should rest",
                  "Sau modal luôn là động từ nguyên mẫu"
                ]
              },
              {
                "t": "9.4. Hai modal đi liền nhau",
                "c": [
                  "I will can go (SAI) → I will be able to go",
                  "You should must (SAI) → chọn một modal",
                  "Cần hai nghĩa thì dùng be able to, have to cho phần cần chia thì"
                ]
              },
              {
                "t": "9.5. Dùng must cho quá khứ",
                "c": [
                  "I must go yesterday (SAI) → I had to go yesterday",
                  "Tương lai: I will have to go"
                ]
              },
              {
                "t": "9.6. Nhầm mustn’t với don’t have to",
                "c": [
                  "You mustn’t come early (SAI nếu ý là không cần) → You don’t have to come early",
                  "Cấm thật sự mới dùng mustn’t"
                ]
              },
              {
                "t": "9.7. Dịch thẳng “có thể” tiếng Việt",
                "c": [
                  "Tiếng Việt “có thể” gom cả khả năng, xin phép, dự đoán, tiếng Anh phải tách: can / could / may / might",
                  "Xin phép lịch sự dùng Could I / May I, đừng dùng I can ... ?"
                ]
              },
              {
                "t": "9.8. Dùng did sai với modal",
                "c": [
                  "Did you can swim? (SAI) → Could you swim?",
                  "Modal tự đảo lên đầu câu, không mượn do / does / did",
                  "Ngoại lệ: have to và need to cần do: Do you have to go?"
                ]
              },
              {
                "t": "9.9. Phát âm mustn’t",
                "c": [
                  {
                    "t": "Chữ t đầu tiên (của must) là âm câm: /ˈmʌsnt/ (bản gốc ghi: “Chữ t đầu âm “t” thứ hai im”)",
                    "k": "fix"
                  },
                  "Nghe kỹ để không nhầm với must"
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "Trả lời câu Could I ...? thì dùng can: “Could I use your phone?” - “Sure, you can.” (KHÔNG: Yes, you could)",
              "can và can’t nghe rất giống nhau: can đọc lướt /kən/, can’t đọc rõ và nhấn mạnh /kɑːnt/ hoặc /kænt/",
              "have to đọc là /ˈhæftə/, has to đọc là /ˈhæstə/",
              "Would you mind ...? nghĩa là “bạn có phiền không”, nên đồng ý thì trả lời No, not at all. (không phải Yes)",
              "Muốn khuyên nhẹ nhàng: Maybe you should ... nghe mềm hơn You must ..."
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "She ___ speak three languages, but she can't say no to her boss.",
          "a": "can",
          "opts": [
            "cans",
            "can to",
            "is can"
          ],
          "ex": "can không thêm -s, không có to."
        },
        {
          "lv": 1,
          "q": "You ___ drink more water. That's your fifth coffee today.",
          "a": "should",
          "opts": [
            "should to",
            "shoulds",
            "ought"
          ],
          "ex": "should + V nguyên mẫu; ought phải có to."
        },
        {
          "lv": 1,
          "q": "___ you open the window, please?",
          "a": "Could",
          "opts": [
            "May",
            "Should",
            "Shall"
          ],
          "ex": "Nhờ vả lịch sự: Could you ...?"
        },
        {
          "lv": 1,
          "q": "I ___ swim when I was five.",
          "a": "could",
          "opts": [
            "can",
            "may",
            "must"
          ],
          "ex": "Khả năng chung trong quá khứ → could."
        },
        {
          "lv": 1,
          "q": "He ___ to work on Saturdays. His boss calls it teamwork.",
          "a": "has",
          "opts": [
            "must",
            "have",
            "should"
          ],
          "ex": "have to chia theo ngôi: he has to."
        },
        {
          "lv": 1,
          "q": "It ___ rain later, so take a raincoat.",
          "a": "might",
          "opts": [
            "mights",
            "might to",
            "maybe"
          ],
          "ex": "might + V nguyên mẫu; maybe không đứng ở vị trí này."
        },
        {
          "lv": 1,
          "q": "We ___ wait for two hours yesterday.",
          "a": "had to",
          "opts": [
            "must",
            "have to",
            "must to"
          ],
          "ex": "Quá khứ của must / have to là had to."
        },
        {
          "lv": 1,
          "q": "You don't ___ to come early. The meeting never starts on time.",
          "a": "have",
          "opts": [
            "must",
            "has",
            "should"
          ],
          "ex": "don't have to = không cần."
        },
        {
          "lv": 1,
          "q": "___ you like some tea?",
          "a": "Would",
          "opts": [
            "Do",
            "Could",
            "Should"
          ],
          "ex": "Mời lịch sự: Would you like ...?"
        },
        {
          "lv": 1,
          "q": "You must ___ tired after such a long day.",
          "a": "be",
          "opts": [
            "are",
            "being",
            "to be"
          ],
          "ex": "must + be = chắc là."
        },
        {
          "lv": 1,
          "q": "___ we have lunch? I'm starving.",
          "a": "Shall",
          "opts": [
            "Would",
            "Ought",
            "Must to"
          ],
          "ex": "Rủ rê: Shall we ...?"
        },
        {
          "lv": 1,
          "q": "She can ___ (cook) very well, but she never does the dishes.",
          "a": "cook",
          "opts": [],
          "ex": "Sau modal là V nguyên mẫu."
        },
        {
          "lv": 1,
          "q": "Lan ___ (have to) get up at five every day.",
          "a": "has to",
          "opts": [],
          "ex": "Ngôi thứ ba số ít → has to."
        },
        {
          "lv": 1,
          "q": "You ought ___ call your mother more often.",
          "a": "to",
          "opts": [],
          "ex": "ought to luôn có to."
        },
        {
          "lv": 2,
          "q": "You ___ smoke here. There's a big red sign behind you.",
          "a": "mustn't",
          "opts": [
            "don't have to",
            "needn't",
            "might not"
          ],
          "ex": "mustn't = cấm."
        },
        {
          "lv": 2,
          "q": "Tomorrow is a holiday, so I ___ get up early. My body will wake up at six anyway.",
          "a": "don't have to",
          "opts": [
            "mustn't",
            "can't",
            "haven't to"
          ],
          "ex": "don't have to = không cần."
        },
        {
          "lv": 2,
          "q": "He ___ be at home. His lights are off and his motorbike is gone.",
          "a": "can't",
          "opts": [
            "mustn't",
            "doesn't have to",
            "must"
          ],
          "ex": "Suy đoán chắc chắn là không → can't be."
        },
        {
          "lv": 2,
          "q": "___ it will rain, so let's stay in and order food.",
          "a": "Maybe",
          "opts": [
            "May be",
            "Might",
            "May"
          ],
          "ex": "maybe (một từ) đứng đầu câu = có lẽ."
        },
        {
          "lv": 2,
          "q": "I'm afraid I ___ come to the party next week.",
          "a": "won't be able to",
          "opts": [
            "won't can",
            "will not can",
            "can't to"
          ],
          "ex": "Không ghép hai modal → will be able to."
        },
        {
          "lv": 2,
          "q": "Did you ___ work last weekend?",
          "a": "have to",
          "opts": [
            "must",
            "had to",
            "has to"
          ],
          "ex": "Did + S + have to + V?"
        },
        {
          "lv": 2,
          "q": "The traffic was awful, but I ___ get to the airport on time.",
          "a": "was able to",
          "opts": [
            "could",
            "can",
            "must"
          ],
          "ex": "Làm được trong một lần cụ thể ở quá khứ → was able to."
        },
        {
          "lv": 2,
          "q": "Would you mind ___ the door?",
          "a": "closing",
          "opts": [
            "to close",
            "close",
            "closed"
          ],
          "ex": "Would you mind + V-ing."
        },
        {
          "lv": 2,
          "q": "I don't think you ___ text your ex at 2 a.m.",
          "a": "should",
          "opts": [
            "shouldn't",
            "ought",
            "must to"
          ],
          "ex": "Phủ định đặt ở I don't think, vế sau dùng should."
        },
        {
          "lv": 2,
          "q": "My phone died, so I ___ (must) borrow a stranger's charger last night.",
          "a": "had to",
          "opts": [],
          "ex": "must không có quá khứ → had to."
        },
        {
          "lv": 3,
          "q": "A: I haven't slept for two days. — B: You ___ be exhausted. Go home.",
          "a": "must",
          "opts": [
            "have to",
            "can",
            "mustn't"
          ],
          "ex": "Suy đoán chắc chắn → must be, không dùng have to."
        },
        {
          "lv": 3,
          "q": "A: ___ I bring anything to the party? — B: No, you ___. Just bring yourself.",
          "a": "Should / don't have to",
          "opts": [
            "Must / mustn't",
            "Would / can't",
            "Should / mustn't"
          ],
          "ex": "Không cần mang → don't have to; mustn't là cấm."
        },
        {
          "lv": 3,
          "q": "A: Is Minh coming tonight? — B: I'm not sure. He ___ be working late.",
          "a": "might",
          "opts": [
            "must",
            "can",
            "has to"
          ],
          "ex": "I'm not sure → might = có thể."
        },
        {
          "lv": 3,
          "q": "A: My soup is cold. — B: That ___ be right. It left the kitchen a minute ago.",
          "a": "can't",
          "opts": [
            "mustn't",
            "needn't",
            "doesn't have to"
          ],
          "ex": "That can't be right = không thể nào."
        },
        {
          "lv": 3,
          "q": "A: Can I tell your sister? — B: No! You ___ tell her. She ___ keep a secret.",
          "a": "mustn't / can't",
          "opts": [
            "don't have to / mustn't",
            "needn't / can't",
            "mustn't / doesn't have to"
          ],
          "ex": "mustn't = cấm; can't = không có khả năng."
        },
        {
          "lv": 3,
          "q": "Câu nào đúng? ___",
          "a": "He has to work on Sunday.",
          "opts": [
            "He must to work on Sunday.",
            "He have to work on Sunday.",
            "He musts work on Sunday."
          ],
          "ex": "must không có to, không thêm -s; have to chia theo ngôi."
        },
        {
          "lv": 3,
          "q": "A: Could I use your phone? — B: Sure, you ___.",
          "a": "can",
          "opts": [
            "could",
            "might",
            "would"
          ],
          "ex": "Hỏi bằng could, cho phép thì trả lời bằng can."
        },
        {
          "lv": 3,
          "q": "When I was a student, I ___ eat instant noodles every night. Now I have a job, and I still do.",
          "a": "would",
          "opts": [
            "should",
            "may",
            "must"
          ],
          "ex": "Thói quen lặp lại trong quá khứ → would."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "Can you help me for a minute?",
          "vi": "Bạn giúp mình một chút được không?"
        },
        {
          "lv": 1,
          "en": "You should get some sleep.",
          "vi": "Bạn nên ngủ một chút đi."
        },
        {
          "lv": 1,
          "en": "I have to work on Saturday.",
          "vi": "Thứ Bảy mình phải đi làm."
        },
        {
          "lv": 1,
          "en": "It might rain this afternoon.",
          "vi": "Chiều nay có thể mưa."
        },
        {
          "lv": 1,
          "en": "Would you like some coffee?",
          "vi": "Bạn uống cà phê không?"
        },
        {
          "lv": 1,
          "en": "Could you speak more slowly, please?",
          "vi": "Bạn nói chậm hơn một chút được không?"
        },
        {
          "lv": 3,
          "en": "You don't have to finish everything today. That's what tomorrow is for.",
          "vi": "Không cần làm xong hết hôm nay đâu. Ngày mai sinh ra để làm gì."
        },
        {
          "lv": 3,
          "en": "I must be getting old, because I was happy to stay home on Friday night.",
          "vi": "Chắc mình già rồi, vì tối thứ Sáu được ở nhà mà mình thấy vui."
        },
        {
          "lv": 3,
          "en": "You mustn't tell my mom how much this bag cost.",
          "vi": "Tuyệt đối không được nói với mẹ mình cái túi này bao nhiêu tiền."
        },
        {
          "lv": 3,
          "en": "I had to smile at my boss for eight hours, so my face is tired.",
          "vi": "Mình phải cười với sếp suốt tám tiếng nên mỏi hết cả mặt."
        },
        {
          "lv": 3,
          "en": "I might go to the gym tonight, but we both know I won't.",
          "vi": "Tối nay có thể mình sẽ đi tập, nhưng cả hai ta đều biết là không."
        },
        {
          "lv": 3,
          "en": "He can't be busy. He has liked three of my photos in the last hour.",
          "vi": "Anh ấy không thể nào bận được. Một tiếng qua anh ấy thả tim ba tấm ảnh của mình rồi."
        }
      ]
    },
    {
      "id": "np14",
      "date": "2026-12-17",
      "title": "NP14 - Danh động từ vs động từ nguyên mẫu (khi nào thêm V-ing)",
      "level": "B1",
      "grammar": {
        "t": "NP14 - Danh động từ vs động từ nguyên mẫu (khi nào thêm V-ing)",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  {
                    "t": "Khi hai động từ đứng cạnh nhau, động từ thứ hai phải đổi dạng:",
                    "c": [
                      "V-ing (danh động từ)",
                      "to V (động từ nguyên mẫu có to)"
                    ]
                  },
                  "Dạng nào phụ thuộc vào ĐỘNG TỪ ĐỨNG TRƯỚC, không phụ thuộc nghĩa tiếng Việt"
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  "V-ing thường nghiêng về việc ĐANG / ĐÃ làm, có thật rồi",
                  "to V thường nghiêng về việc SẮP / ĐỊNH làm, chưa xảy ra",
                  "Mẹo nhớ: V-ing nhìn lại phía sau, to V nhìn về phía trước"
                ]
              },
              {
                "t": "2.3. Vì sao phải phân biệt?",
                "c": [
                  "Tiếng Việt chỉ nói “thích đi”, “quên gửi”, còn tiếng Anh phải chọn dạng",
                  "Một số động từ đổi dạng là đổi hẳn nghĩa (xem mục 5)"
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại NP13: sau modal luôn là V nguyên mẫu KHÔNG có to, đừng lẫn với bài này"
                ]
              }
            ]
          },
          {
            "t": "ĐỘNG TỪ + V-ing (thích, tránh, kết thúc)",
            "c": [
              {
                "t": "3.1. Công thức",
                "c": [
                  "S + động từ + V-ing",
                  "Phủ định: S + động từ + not + V-ing"
                ]
              },
              {
                "t": "3.2. Nhóm động từ hay gặp",
                "c": [
                  {
                    "t": "Yêu / ghét:",
                    "c": [
                      "enjoy",
                      "mind",
                      "dislike",
                      "can’t stand"
                    ]
                  },
                  {
                    "t": "Tránh / hoãn / dừng:",
                    "c": [
                      "avoid",
                      "delay",
                      "postpone",
                      "give up",
                      "finish"
                    ]
                  },
                  {
                    "t": "Suy nghĩ / đề nghị:",
                    "c": [
                      "consider",
                      "suggest",
                      "imagine",
                      "admit",
                      "deny",
                      {
                        "t": "suggest không đi với tân ngữ + to V: He suggested me to go (SAI) → He suggested going / He suggested (that) I go",
                        "k": "tip"
                      }
                    ]
                  },
                  {
                    "t": "Khác:",
                    "c": [
                      "keep",
                      "practise",
                      "miss",
                      "risk"
                    ]
                  }
                ]
              },
              {
                "t": "3.3. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I enjoy flying in the early morning. (Mình thích bay vào sáng sớm.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I miss eating my mom’s cooking. (Mình nhớ món mẹ nấu.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "She avoids going out in the midday heat. (Cô ấy tránh ra ngoài lúc nắng gắt.)"
                    ]
                  }
                ]
              },
              {
                "t": "3.4. Dấu hiệu nhận biết",
                "c": [
                  "Cảm xúc thích / ghét kèm hành động → V-ing",
                  "Hành động tránh, hoãn, dừng, tiếp tục → V-ing",
                  "Đứng sau giới từ → luôn V-ing: interested in learning, good at landing"
                ]
              },
              {
                "t": "3.5. Dùng trong Speaking",
                "c": [
                  "I can’t stand waiting for the weather to clear.",
                  "I’m thinking of moving to a new dorm."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  {
                    "t": "Mẹo nhớ nhóm này: MEGAFAP",
                    "c": [
                      "Mind",
                      "Enjoy",
                      "Give up",
                      "Avoid",
                      "Finish",
                      "Admit",
                      "Practise"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "ĐỘNG TỪ + to V (muốn, quyết định, hy vọng)",
            "c": [
              {
                "t": "4.1. Công thức",
                "c": [
                  "S + động từ + to V",
                  "S + động từ + tân ngữ + to V: want / ask / tell / allow + O + to V",
                  "Phủ định: S + động từ + not to V"
                ]
              },
              {
                "t": "4.2. Nhóm động từ hay gặp",
                "c": [
                  {
                    "t": "Muốn / hy vọng:",
                    "c": [
                      "want",
                      "hope",
                      "wish",
                      "expect",
                      "would like"
                    ]
                  },
                  {
                    "t": "Quyết định / kế hoạch:",
                    "c": [
                      "decide",
                      "plan",
                      "choose",
                      "promise",
                      "refuse"
                    ]
                  },
                  {
                    "t": "Khả năng / cố gắng:",
                    "c": [
                      "manage",
                      "afford",
                      "learn",
                      "fail",
                      "seem"
                    ]
                  },
                  {
                    "t": "Có tân ngữ:",
                    "c": [
                      "ask",
                      "tell",
                      "allow",
                      "advise",
                      "remind",
                      {
                        "t": "advise / allow không có tân ngữ thì dùng V-ing: The doctor advised me to rest. / The doctor advised resting.",
                        "k": "tip"
                      }
                    ]
                  }
                ]
              },
              {
                "t": "4.3. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I decided to study abroad. (Mình quyết định đi học xa.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I hope to fly solo next month. (Mình hy vọng tháng sau được bay một mình.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "My instructor told me to relax. (Thầy dặn mình thả lỏng.)"
                    ]
                  }
                ]
              },
              {
                "t": "4.4. Dấu hiệu nhận biết",
                "c": [
                  "Mong muốn, dự định, quyết tâm hướng về tương lai → to V",
                  "Có người bị sai bảo, cho phép, nhắc nhở → O + to V",
                  "Mục đích “để” → to V: I called home to say hi."
                ]
              },
              {
                "t": "4.5. Dùng trong Speaking",
                "c": [
                  "I want to improve my English before the exam.",
                  "I’m planning to visit Bali this weekend."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "Tính từ + to V: happy to help, ready to fly, easy to learn"
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "make / let + O + V nguyên mẫu (KHÔNG to): The heat made me sleep badly."
                ]
              }
            ]
          },
          {
            "t": "ĐỘNG TỪ ĐI ĐƯỢC CẢ HAI (đổi nghĩa hoặc không)",
            "c": [
              {
                "t": "5.1. Đổi nghĩa hoàn toàn",
                "c": [
                  {
                    "t": "stop",
                    "c": [
                      "stop + V-ing = ngừng hẳn việc đó",
                      "stop + to V = dừng lại để làm việc khác",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "I stopped smoking. (Mình bỏ thuốc.) / I stopped to smoke. (Mình dừng lại để hút.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "remember",
                    "c": [
                      "remember + V-ing = nhớ là đã làm rồi",
                      "remember + to V = nhớ để làm, chưa làm",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "I remember calling home. (Mình nhớ là đã gọi về nhà.) / Remember to call home. (Nhớ gọi về nhà nhé.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "forget",
                    "c": [
                      "forget + V-ing = quên là đã làm rồi",
                      {
                        "t": "Nói thường ngày, forget + V-ing gần như chỉ gặp trong never forget: I’ll never forget flying solo for the first time. Quên là đã khóa cửa thì hay nói: I forgot (that) I had locked the door.",
                        "k": "tip"
                      },
                      "forget + to V = quên không làm",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "I forgot locking the door. (Mình quên là đã khóa cửa.) / I forgot to lock the door. (Mình quên khóa cửa.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "try",
                    "c": [
                      "try + V-ing = thử xem có ổn không",
                      "try + to V = cố gắng làm",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "Try adding more water. (Thử cho thêm nước xem.) / I tried to open it but failed. (Mình cố mở nhưng không được.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "regret",
                    "c": [
                      "regret + V-ing = hối hận vì đã làm",
                      "regret + to V = tiếc phải báo (tin xấu)",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "I regret leaving early. (Mình hối hận vì về sớm.) / I regret to tell you the flight is cancelled. (Rất tiếc báo chuyến bay bị hủy.)"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "t": "5.2. Gần như không đổi nghĩa",
                "c": [
                  {
                    "t": "like / love / hate / prefer",
                    "c": [
                      "V-ing: nói chung, sở thích hằng ngày",
                      "to V: ý cụ thể, một lần",
                      {
                        "t": "Nói về một lần cụ thể thì dùng would like / would love / would hate + to V: I’d like to cook tonight.",
                        "k": "tip"
                      },
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "I like cooking. / I like to cook on Sundays."
                        ]
                      }
                    ]
                  },
                  {
                    "t": "start / begin / continue",
                    "c": [
                      "Hai dạng đều đúng, nghĩa như nhau",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "It started raining. / It started to rain."
                        ]
                      }
                    ]
                  },
                  "Lưu ý: không dùng V-ing sau V-ing: It was starting to rain (KHÔNG: starting raining)"
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "6.1. Dùng to V sau động từ nhóm V-ing",
                "c": [
                  "I enjoy to fly (SAI) → I enjoy flying",
                  "She avoids to go out (SAI) → She avoids going out"
                ]
              },
              {
                "t": "6.2. Dùng V-ing sau động từ nhóm to V",
                "c": [
                  "I want going home (SAI) → I want to go home",
                  "He decided moving (SAI) → He decided to move"
                ]
              },
              {
                "t": "6.3. Dịch thẳng từ tiếng Việt",
                "c": [
                  "Tiếng Việt “thích đi” và “muốn đi” giống nhau, tiếng Anh enjoy going khác want to go"
                ]
              },
              {
                "t": "6.4. Sau giới từ dùng to V",
                "c": [
                  "I’m interested in to learn (SAI) → I’m interested in learning",
                  "Sau giới từ luôn V-ing"
                ]
              },
              {
                "t": "6.5. Nhầm “to” giới từ với “to” của động từ",
                "c": [
                  "look forward to + V-ing: I look forward to seeing you. (KHÔNG: look forward to see)",
                  "be used to + V-ing: I’m used to waking up early.",
                  {
                    "t": "Đừng lẫn với used to + V = trước đây hay làm: I used to wake up late. (giờ không còn nữa)",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "6.6. Quên đổi nghĩa với stop / remember / forget",
                "c": [
                  "Đọc kỹ nghĩa trước khi chọn dạng, đổi dạng là đổi nghĩa (xem mục 5)"
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "want to nói nhanh thành wanna, going to thành gonna: nghe hiểu là được, viết thì dùng dạng đầy đủ",
              "Từ chối lịch sự: I’d love to, but ... (có to, không nói I’d love, but ...)",
              "Nói về sở thích: I’m into cooking. / I’m not into running. (into là giới từ nên dùng V-ing)",
              "Nice to meet you. (gặp lần đầu) / Nice meeting you. (lúc chia tay)",
              "help đi với V hoặc to V đều được: Can you help me (to) move this?"
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "I enjoy ___ alone. Nobody asks for my last piece of chicken.",
          "a": "eating",
          "opts": [
            "to eat",
            "eat",
            "to eating"
          ],
          "ex": "enjoy + V-ing."
        },
        {
          "lv": 1,
          "q": "She wants ___ a new phone.",
          "a": "to buy",
          "opts": [
            "buying",
            "buy",
            "to buying"
          ],
          "ex": "want + to V."
        },
        {
          "lv": 1,
          "q": "He decided ___ his job.",
          "a": "to quit",
          "opts": [
            "quitting",
            "quit",
            "to quitting"
          ],
          "ex": "decide + to V."
        },
        {
          "lv": 1,
          "q": "Have you finished ___ the report?",
          "a": "writing",
          "opts": [
            "to write",
            "write",
            "wrote"
          ],
          "ex": "finish + V-ing."
        },
        {
          "lv": 1,
          "q": "I'm good at ___ excuses.",
          "a": "making",
          "opts": [
            "make",
            "to make",
            "made"
          ],
          "ex": "Sau giới từ (at) là V-ing."
        },
        {
          "lv": 1,
          "q": "My mom told me ___ a jacket. It's 35 degrees.",
          "a": "to bring",
          "opts": [
            "bringing",
            "bring",
            "brought"
          ],
          "ex": "tell + tân ngữ + to V."
        },
        {
          "lv": 1,
          "q": "They hope ___ a house before they turn sixty.",
          "a": "to own",
          "opts": [
            "owning",
            "own",
            "to owning"
          ],
          "ex": "hope + to V."
        },
        {
          "lv": 1,
          "q": "Would you mind ___ the music down?",
          "a": "turning",
          "opts": [
            "to turn",
            "turn",
            "turned"
          ],
          "ex": "mind + V-ing."
        },
        {
          "lv": 1,
          "q": "I can't afford ___ in the city centre.",
          "a": "to live",
          "opts": [
            "living",
            "live",
            "to living"
          ],
          "ex": "afford + to V."
        },
        {
          "lv": 1,
          "q": "Please don't give up ___. You're almost there.",
          "a": "trying",
          "opts": [
            "to try",
            "try",
            "tried"
          ],
          "ex": "give up + V-ing."
        },
        {
          "lv": 1,
          "q": "My boss made me ___ on Sunday.",
          "a": "work",
          "opts": [
            "to work",
            "working",
            "worked"
          ],
          "ex": "make + tân ngữ + V nguyên mẫu, không có to."
        },
        {
          "lv": 1,
          "q": "I miss ___ (sleep) until noon.",
          "a": "sleeping",
          "opts": [],
          "ex": "miss + V-ing."
        },
        {
          "lv": 1,
          "q": "She promised ___ (call) me back. That was in 2023.",
          "a": "to call",
          "opts": [],
          "ex": "promise + to V."
        },
        {
          "lv": 1,
          "q": "He avoids ___ (talk) about money.",
          "a": "talking",
          "opts": [],
          "ex": "avoid + V-ing."
        },
        {
          "lv": 2,
          "q": "I'm looking forward to ___ you on Friday.",
          "a": "seeing",
          "opts": [
            "see",
            "saw",
            "seen"
          ],
          "ex": "look forward to + V-ing (to là giới từ)."
        },
        {
          "lv": 2,
          "q": "I'm used to ___ up at five, but I'm not used to being happy about it.",
          "a": "waking",
          "opts": [
            "wake",
            "woke",
            "woken"
          ],
          "ex": "be used to + V-ing = quen với."
        },
        {
          "lv": 2,
          "q": "Don't forget ___ the door when you leave.",
          "a": "to lock",
          "opts": [
            "locking",
            "lock",
            "to locking"
          ],
          "ex": "forget + to V = quên không làm."
        },
        {
          "lv": 2,
          "q": "I'm so full. I need to stop ___.",
          "a": "eating",
          "opts": [
            "to eat",
            "eat",
            "eaten"
          ],
          "ex": "stop + V-ing = ngừng hẳn."
        },
        {
          "lv": 2,
          "q": "On the way home, we stopped ___ some fruit.",
          "a": "to buy",
          "opts": [
            "buying",
            "buy",
            "bought"
          ],
          "ex": "stop + to V = dừng lại để làm việc khác."
        },
        {
          "lv": 2,
          "q": "The doctor advised me ___ less coffee. I'm looking for a new doctor.",
          "a": "to drink",
          "opts": [
            "drinking",
            "drink",
            "drank"
          ],
          "ex": "advise + tân ngữ + to V."
        },
        {
          "lv": 2,
          "q": "He suggested ___ a taxi.",
          "a": "taking",
          "opts": [
            "to take",
            "take",
            "me to take"
          ],
          "ex": "suggest + V-ing."
        },
        {
          "lv": 2,
          "q": "She let me ___ her car once. Only once.",
          "a": "drive",
          "opts": [
            "to drive",
            "driving",
            "drove"
          ],
          "ex": "let + tân ngữ + V nguyên mẫu."
        },
        {
          "lv": 2,
          "q": "I decided ___ the wedding. Too many aunts, too many questions.",
          "a": "not to go to",
          "opts": [
            "to not going to",
            "not going to",
            "don't go to"
          ],
          "ex": "Phủ định: not + to V."
        },
        {
          "lv": 2,
          "q": "I called my parents ___ (say) I was still alive.",
          "a": "to say",
          "opts": [],
          "ex": "Chỉ mục đích “để” → to V."
        },
        {
          "lv": 3,
          "q": "A: Did you lock the door? — B: Yes, I remember ___ it.",
          "a": "locking",
          "opts": [
            "to lock",
            "lock",
            "locked"
          ],
          "ex": "remember + V-ing = nhớ là đã làm."
        },
        {
          "lv": 3,
          "q": "A: The printer isn't working. — B: Try ___ it off and on again.",
          "a": "turning",
          "opts": [
            "to turning",
            "turn",
            "turned"
          ],
          "ex": "try + V-ing = thử xem có được không."
        },
        {
          "lv": 3,
          "q": "A: Why are you so sad? — B: I regret ___ my ex last night. He replied with a thumbs up.",
          "a": "texting",
          "opts": [
            "to text",
            "text",
            "texted"
          ],
          "ex": "regret + V-ing = hối hận vì đã làm."
        },
        {
          "lv": 3,
          "q": "I enjoy ___ home, but I want ___ out tonight for once.",
          "a": "staying / to go",
          "opts": [
            "to stay / going",
            "staying / going",
            "to stay / to go"
          ],
          "ex": "enjoy + V-ing; want + to V."
        },
        {
          "lv": 3,
          "q": "A: Do you still smoke? — B: No, I stopped ___ last year. Now I just eat.",
          "a": "smoking",
          "opts": [
            "to smoke",
            "smoke",
            "smoked"
          ],
          "ex": "stop + V-ing = bỏ hẳn; stop to smoke = dừng lại để hút."
        },
        {
          "lv": 3,
          "q": "A: Are you interested in ___ overtime? — B: I'm interested in ___ paid.",
          "a": "working / getting",
          "opts": [
            "to work / to get",
            "work / get",
            "working / get"
          ],
          "ex": "interested in + V-ing."
        },
        {
          "lv": 3,
          "q": "I used to ___ late, but now I'm used to ___ up at six.",
          "a": "sleep / getting",
          "opts": [
            "sleeping / getting",
            "sleep / get",
            "sleeping / get"
          ],
          "ex": "used to + V = trước đây hay làm; be used to + V-ing = đã quen."
        },
        {
          "lv": 3,
          "q": "Câu nào đúng? ___",
          "a": "I can't stand waiting in line.",
          "opts": [
            "I can't stand wait in line.",
            "I want waiting in line.",
            "I avoid to wait in line."
          ],
          "ex": "can't stand + V-ing; want + to V; avoid + V-ing."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "I enjoy cooking at home.",
          "vi": "Mình thích nấu ăn ở nhà."
        },
        {
          "lv": 1,
          "en": "I want to learn a new language.",
          "vi": "Mình muốn học một ngôn ngữ mới."
        },
        {
          "lv": 1,
          "en": "I'm good at making excuses.",
          "vi": "Mình giỏi viện cớ lắm."
        },
        {
          "lv": 1,
          "en": "Don't forget to lock the door.",
          "vi": "Đừng quên khóa cửa nhé."
        },
        {
          "lv": 1,
          "en": "I decided to stay home tonight.",
          "vi": "Mình quyết định tối nay ở nhà."
        },
        {
          "lv": 1,
          "en": "I'm looking forward to seeing you.",
          "vi": "Mình mong gặp bạn lắm."
        },
        {
          "lv": 3,
          "en": "I stopped drinking coffee for a week, and nobody enjoyed working with me.",
          "vi": "Mình ngừng uống cà phê một tuần, và không ai thấy vui khi làm việc với mình."
        },
        {
          "lv": 3,
          "en": "I remember putting my keys somewhere safe, so now I'll never find them.",
          "vi": "Mình nhớ là đã cất chìa khóa ở chỗ an toàn, nên giờ thì khỏi tìm ra."
        },
        {
          "lv": 3,
          "en": "My mom keeps asking me to bring someone home, so I brought my laundry.",
          "vi": "Mẹ cứ giục mình dẫn ai đó về nhà, nên mình mang đồ dơ về."
        },
        {
          "lv": 3,
          "en": "I'm trying to save money, but my friends keep getting married.",
          "vi": "Mình đang cố tiết kiệm mà bạn bè cứ lần lượt cưới."
        },
        {
          "lv": 3,
          "en": "I regret opening the email from my boss on a Sunday night.",
          "vi": "Mình hối hận vì đã mở email của sếp vào tối Chủ Nhật."
        },
        {
          "lv": 3,
          "en": "I can't stand waiting in line, especially when I'm the one who is late.",
          "vi": "Mình không chịu nổi cảnh xếp hàng, nhất là khi chính mình là người bị trễ."
        }
      ]
    },
    {
      "id": "np15",
      "date": "2026-12-21",
      "title": "NP15 - Câu bị động",
      "level": "B1",
      "grammar": {
        "t": "NP15 - Câu bị động",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  "Câu bị động = đưa người / vật chịu tác động lên làm chủ ngữ",
                  "Công thức chung: S + be + V3 (+ by + tác nhân)",
                  "Thì của câu do be quyết định, V3 giữ nguyên"
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  "Chủ ngữ đứng ra “nhận” hành động thay vì “làm” hành động",
                  "Tiếng Việt hay nói “bị / được”, tiếng Anh dùng be + V3",
                  "Mẹo nhớ: đổi chỗ tân ngữ lên làm chủ ngữ, động từ thì đổi thành be + V3"
                ]
              },
              {
                "t": "2.3. Khi nào dùng bị động?",
                "c": [
                  "Không biết hoặc không cần nói ai làm: My bag was stolen.",
                  "Nhấn mạnh kết quả, không nhấn người làm: The runway is cleaned every day.",
                  "Văn phong trang trọng, thông báo: Passengers are requested to remain seated."
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại NP13: modal + V nguyên mẫu, sang bị động thì modal + be + V3",
                  "Nhớ lại NP14: không nhầm V-ing với V3"
                ]
              }
            ]
          },
          {
            "t": "Bị động các thì (be + V3)",
            "c": [
              {
                "t": "3.1. Cách đổi từ chủ động sang bị động",
                "c": [
                  "Bước 1: lấy tân ngữ lên làm chủ ngữ",
                  "Bước 2: chia be theo đúng thì của câu gốc",
                  "Bước 3: động từ chính đổi thành V3",
                  "Bước 4: chủ ngữ cũ xuống cuối sau by (bỏ đi nếu không quan trọng)",
                  {
                    "t": "Động từ có hai tân ngữ (give, send, tell, offer...) hay lấy NGƯỜI làm chủ ngữ: They gave me a free ticket. → I was given a free ticket.",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "3.2. Bảng các thì",
                "c": [
                  {
                    "t": "Hiện tại đơn:",
                    "c": [
                      "am / is / are + V3",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "English is spoken here. (Ở đây người ta nói tiếng Anh.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Hiện tại tiếp diễn:",
                    "c": [
                      "am / is / are + being + V3",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The plane is being checked. (Chiếc máy bay đang được kiểm tra.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Hiện tại hoàn thành:",
                    "c": [
                      "has / have + been + V3",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "My visa has been approved. (Visa của mình đã được duyệt.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Quá khứ đơn:",
                    "c": [
                      "was / were + V3",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The lesson was cancelled. (Buổi học bị hủy.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Quá khứ tiếp diễn:",
                    "c": [
                      "was / were + being + V3",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The runway was being repaired. (Lúc đó đường băng đang được sửa.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Quá khứ hoàn thành:",
                    "c": [
                      "had + been + V3",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The flight had been delayed before we arrived. (Chuyến bay đã bị hoãn trước khi tụi mình tới.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Tương lai đơn:",
                    "c": [
                      "will + be + V3",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The results will be announced tomorrow. (Ngày mai sẽ công bố kết quả.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Tương lai gần:",
                    "c": [
                      "am / is / are + going to be + V3",
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The exam is going to be held next week. (Kỳ thi sẽ được tổ chức tuần sau.)"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "t": "3.3. Dấu hiệu nhận biết",
                "c": [
                  "Chủ ngữ không tự làm hành động, mà chịu tác động → bị động",
                  "Có “by + người làm” → gần như chắc chắn bị động",
                  "Tiếng Việt có “bị / được” → thường là bị động"
                ]
              },
              {
                "t": "3.4. Dùng trong Speaking",
                "c": [
                  "My flight was delayed because of the storm.",
                  "The food here is cooked with a lot of spices."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "Chỉ động từ có tân ngữ (ngoại động từ) mới đổi được sang bị động"
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  {
                    "t": "Nội động từ không có bị động: happen, arrive, die, sleep",
                    "c": [
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The accident was happened (SAI) → The accident happened"
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "t": "Bị động với modal, câu hỏi, phủ định",
            "c": [
              {
                "t": "4.1. Với modal",
                "c": [
                  "Công thức: S + modal + be + V3",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The form must be signed today. (Giấy này phải được ký hôm nay.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "Your visa can be extended online. (Visa có thể gia hạn online.)"
                    ]
                  },
                  {
                    "t": "Modal quá khứ: modal + have been + V3",
                    "c": [
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The report should have been finished yesterday. (Lẽ ra báo cáo phải xong hôm qua.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Nhớ lại NP14: make + O + V, sang bị động thì thêm to: My boss made me wait. → I was made to wait.",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "4.2. Câu phủ định",
                "c": [
                  "Thêm not sau trợ động từ đầu tiên",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The door wasn’t locked. (Cửa đã không được khóa.)"
                    ]
                  }
                ]
              },
              {
                "t": "4.3. Câu hỏi",
                "c": [
                  "Đảo trợ động từ đầu lên trước chủ ngữ",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "Was the class cancelled? (Lớp có bị hủy không?)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "When will the results be announced? (Khi nào công bố kết quả?)"
                    ]
                  }
                ]
              },
              {
                "t": "4.4. Dùng trong Speaking",
                "c": [
                  "Can this be done by tomorrow?",
                  "It hasn’t been decided yet."
                ]
              }
            ]
          },
          {
            "t": "Dạng đặc biệt",
            "c": [
              {
                "t": "5.1. HAVE something DONE (nhờ người khác làm)",
                "c": [
                  "Công thức: S + have / has + O + V3",
                  {
                    "t": "have chia theo thì như động từ thường: I had it fixed. / I’ll have it fixed. / I’m having it fixed.",
                    "k": "tip"
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I had my hair cut yesterday. (Hôm qua mình đi cắt tóc.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I need to have my laundry done. (Mình cần nhờ người giặt đồ.)"
                    ]
                  },
                  "Khác với tự làm: I cut my hair = tự cắt, I had my hair cut = nhờ thợ cắt"
                ]
              },
              {
                "t": "5.2. GET + V3",
                "c": [
                  "get + V3 = bị / được, nghe đời thường hơn be + V3",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I got lost in Jakarta. (Mình bị lạc ở Jakarta.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "He got fired last month. (Tháng trước anh ấy bị sa thải.)"
                    ]
                  }
                ]
              },
              {
                "t": "5.3. It is said that / S is said to V",
                "c": [
                  {
                    "t": "Nhóm động từ tường thuật:",
                    "c": [
                      "say",
                      "believe",
                      "think",
                      "report",
                      "know"
                    ]
                  },
                  {
                    "t": "Dạng 1: It is said that + câu",
                    "c": [
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "It is said that the weather here is hot all year. (Người ta nói thời tiết ở đây nóng quanh năm.)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Dạng 2: S + is said + to V",
                    "c": [
                      {
                        "t": "Ví dụ:",
                        "c": [
                          "The weather here is said to be hot all year. (Nghe nói thời tiết ở đây nóng quanh năm.)"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "t": "5.4. Dùng trong Speaking",
                "c": [
                  "I’m going to have my phone fixed this weekend.",
                  "It’s said that the food in Yogyakarta is amazing."
                ]
              },
              {
                "t": "Ghi chú",
                "c": [
                  "have something done nghe tự nhiên hơn khi nói về dịch vụ (cắt tóc, sửa xe, chụp ảnh)"
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "6.1. Quên be, chỉ dùng V3",
                "c": [
                  "The door locked (SAI) → The door was locked",
                  {
                    "t": "The door locked chỉ đúng khi ý là cửa tự khóa. Có người khóa thì phải dùng was locked",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "6.2. Dùng V nguyên mẫu thay V3",
                "c": [
                  "The form is sign (SAI) → The form is signed"
                ]
              },
              {
                "t": "6.3. Bị động cho nội động từ",
                "c": [
                  "It was happened yesterday (SAI) → It happened yesterday"
                ]
              },
              {
                "t": "6.4. Sai thì của be",
                "c": [
                  "The report is finished yesterday (SAI) → The report was finished yesterday",
                  "Thì của câu bị động phải giống câu chủ động gốc"
                ]
              },
              {
                "t": "6.5. Lạm dụng by",
                "c": [
                  "Thêm by + tác nhân khi không cần: My bag was stolen by someone. (không cần)",
                  "Chỉ dùng by khi tác nhân quan trọng hoặc bất ngờ"
                ]
              },
              {
                "t": "6.6. Nhầm have something done với tự làm",
                "c": [
                  "I cut my hair at the salon (SAI ý) → I had my hair cut at the salon"
                ]
              },
              {
                "t": "6.7. Dịch thẳng “bị / được”",
                "c": [
                  "Không phải mọi câu tiếng Việt có “bị / được” đều cần bị động",
                  "Chỉ dùng bị động khi chủ ngữ thật sự chịu tác động"
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "Sinh ra ở đâu: I was born in Hue. (KHÔNG: I born / I am born)",
              "been đọc ngắn /bɪn/, being đọc hai âm /ˈbiːɪŋ/: has been fixed (đã sửa xong), is being fixed (đang sửa)",
              "“Mình bị ốm / bị mệt” không phải bị động: I’m sick. / I’m tired.",
              "“Mình bị kẹt xe” hay nói: I got stuck in traffic.",
              "Nói chuyện thường ngày, câu chủ động với they / someone nghe nhẹ hơn: Someone stole my bike. / They cancelled the class."
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "English ___ here.",
          "a": "is spoken",
          "opts": [
            "speaks",
            "is speaking",
            "is speak"
          ],
          "ex": "Hiện tại đơn bị động: am / is / are + V3."
        },
        {
          "lv": 1,
          "q": "My bike ___ last night.",
          "a": "was stolen",
          "opts": [
            "stole",
            "is stolen",
            "was stealing"
          ],
          "ex": "Quá khứ đơn bị động: was / were + V3."
        },
        {
          "lv": 1,
          "q": "This house ___ in 1990.",
          "a": "was built",
          "opts": [
            "built",
            "is built",
            "was building"
          ],
          "ex": "Có mốc quá khứ → was + V3."
        },
        {
          "lv": 1,
          "q": "The rooms ___ every day.",
          "a": "are cleaned",
          "opts": [
            "clean",
            "is cleaned",
            "are cleaning"
          ],
          "ex": "Chủ ngữ số nhiều, hiện tại đơn → are + V3."
        },
        {
          "lv": 1,
          "q": "The meeting has ___ cancelled. What a beautiful Monday.",
          "a": "been",
          "opts": [
            "be",
            "being",
            "was"
          ],
          "ex": "Hiện tại hoàn thành: has / have + been + V3."
        },
        {
          "lv": 1,
          "q": "The results will ___ announced tomorrow.",
          "a": "be",
          "opts": [
            "been",
            "being",
            "are"
          ],
          "ex": "will + be + V3."
        },
        {
          "lv": 1,
          "q": "This form must ___ today.",
          "a": "be signed",
          "opts": [
            "sign",
            "be sign",
            "signed"
          ],
          "ex": "modal + be + V3."
        },
        {
          "lv": 1,
          "q": "This cake was made ___ my grandmother.",
          "a": "by",
          "opts": [
            "from",
            "with",
            "of"
          ],
          "ex": "by + người làm."
        },
        {
          "lv": 1,
          "q": "The lift is ___ repaired right now, so enjoy the stairs.",
          "a": "being",
          "opts": [
            "been",
            "be",
            "having"
          ],
          "ex": "Đang diễn ra: is + being + V3."
        },
        {
          "lv": 1,
          "q": "___ the class cancelled yesterday?",
          "a": "Was",
          "opts": [
            "Did",
            "Is",
            "Were"
          ],
          "ex": "Câu hỏi: đảo was lên trước chủ ngữ."
        },
        {
          "lv": 1,
          "q": "Nothing ___ yesterday. It was perfect.",
          "a": "happened",
          "opts": [
            "was happened",
            "is happened",
            "were happened"
          ],
          "ex": "happen là nội động từ, không có bị động."
        },
        {
          "lv": 1,
          "q": "These photos were ___ (take) in Hoi An.",
          "a": "taken",
          "opts": [],
          "ex": "take - took - taken."
        },
        {
          "lv": 1,
          "q": "The window was ___ (break) by my nephew. He says it was the wind.",
          "a": "broken",
          "opts": [],
          "ex": "break - broke - broken."
        },
        {
          "lv": 1,
          "q": "Dinner is ___ (serve) at seven.",
          "a": "served",
          "opts": [],
          "ex": "is + V3."
        },
        {
          "lv": 2,
          "q": "I ___ at the salon yesterday.",
          "a": "had my hair cut",
          "opts": [
            "had cut my hair",
            "cut my hair by",
            "was cut my hair"
          ],
          "ex": "Nhờ người khác làm: have + O + V3."
        },
        {
          "lv": 2,
          "q": "He got ___ last month, but he looks ten years younger.",
          "a": "fired",
          "opts": [
            "fire",
            "firing",
            "to fire"
          ],
          "ex": "get + V3 = bị / được (thân mật)."
        },
        {
          "lv": 2,
          "q": "The report should ___ yesterday.",
          "a": "have been finished",
          "opts": [
            "be finished",
            "been finished",
            "has been finished"
          ],
          "ex": "Lẽ ra đã phải xong: should + have been + V3."
        },
        {
          "lv": 2,
          "q": "When I arrived, all the food had already ___.",
          "a": "been eaten",
          "opts": [
            "eaten",
            "be eaten",
            "being eaten"
          ],
          "ex": "Quá khứ hoàn thành: had + been + V3."
        },
        {
          "lv": 2,
          "q": "It ___ that money can't buy happiness, but I'd like to check for myself.",
          "a": "is said",
          "opts": [
            "says",
            "said",
            "is saying"
          ],
          "ex": "It is said that ... = người ta nói rằng."
        },
        {
          "lv": 2,
          "q": "This coffee shop is said ___ the best egg coffee in Hanoi.",
          "a": "to have",
          "opts": [
            "have",
            "having",
            "that has"
          ],
          "ex": "S + is said + to V."
        },
        {
          "lv": 2,
          "q": "The road ___ repaired when we got there, so we sat in traffic for an hour.",
          "a": "was being",
          "opts": [
            "was been",
            "is being",
            "has being"
          ],
          "ex": "Quá khứ tiếp diễn: was / were + being + V3."
        },
        {
          "lv": 2,
          "q": "I need to have my laptop ___.",
          "a": "fixed",
          "opts": [
            "fix",
            "fixing",
            "to fix"
          ],
          "ex": "have + O + V3."
        },
        {
          "lv": 2,
          "q": "Your package ___ yet.",
          "a": "hasn't been delivered",
          "opts": [
            "hasn't delivered",
            "wasn't been delivered",
            "hasn't been delivering"
          ],
          "ex": "yet → hiện tại hoàn thành: hasn't been + V3."
        },
        {
          "lv": 2,
          "q": "Where was this phone ___ (make)?",
          "a": "made",
          "opts": [],
          "ex": "make - made - made."
        },
        {
          "lv": 3,
          "q": "A: Why are you walking? — B: My motorbike ___ at the moment.",
          "a": "is being fixed",
          "opts": [
            "is fixing",
            "has fixed",
            "is been fixed"
          ],
          "ex": "at the moment → is being + V3."
        },
        {
          "lv": 3,
          "q": "A: What happened to your hand? — B: I ___ by my own cat.",
          "a": "was bitten",
          "opts": [
            "bit",
            "was biting",
            "have bitten"
          ],
          "ex": "Có by + tác nhân → bị động."
        },
        {
          "lv": 3,
          "q": "A: How was the party? — B: No idea. I ___. I just saw the photos.",
          "a": "wasn't invited",
          "opts": [
            "didn't invite",
            "wasn't inviting",
            "haven't invited"
          ],
          "ex": "Mình không được mời → wasn't invited."
        },
        {
          "lv": 3,
          "q": "“My boss wrote this email at 2 a.m.” = ___",
          "a": "This email was written by my boss at 2 a.m.",
          "opts": [
            "This email is written by my boss at 2 a.m.",
            "This email was wrote by my boss at 2 a.m.",
            "This email wrote by my boss at 2 a.m."
          ],
          "ex": "wrote (quá khứ đơn) → was + written."
        },
        {
          "lv": 3,
          "q": "Câu nào đúng? ___",
          "a": "The accident happened last night.",
          "opts": [
            "The accident was happened last night.",
            "The accident is happened last night.",
            "The accident has been happened last night."
          ],
          "ex": "happen không dùng ở bị động."
        },
        {
          "lv": 3,
          "q": "A: Did you paint the room yourselves? — B: No, we ___.",
          "a": "had it painted",
          "opts": [
            "had painted it",
            "painted it",
            "were painted it"
          ],
          "ex": "Thuê người sơn → have it painted."
        },
        {
          "lv": 3,
          "q": "A: Can I pay later? — B: Sorry, the bill ___ before you leave.",
          "a": "must be paid",
          "opts": [
            "must pay",
            "must be pay",
            "must been paid"
          ],
          "ex": "modal + be + V3."
        },
        {
          "lv": 3,
          "q": "The decision ___ last week, but nobody ___ until today.",
          "a": "was made / was told",
          "opts": [
            "made / told",
            "was made / told",
            "is made / was told"
          ],
          "ex": "Quyết định được đưa ra, không ai được báo → cả hai đều bị động."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "My flight was delayed.",
          "vi": "Chuyến bay của mình bị hoãn."
        },
        {
          "lv": 1,
          "en": "This house was built in 1990.",
          "vi": "Căn nhà này được xây năm 1990."
        },
        {
          "lv": 1,
          "en": "English is spoken here.",
          "vi": "Ở đây người ta nói tiếng Anh."
        },
        {
          "lv": 1,
          "en": "My phone was stolen last night.",
          "vi": "Tối qua mình bị trộm mất điện thoại."
        },
        {
          "lv": 1,
          "en": "The meeting was cancelled.",
          "vi": "Cuộc họp bị hủy rồi."
        },
        {
          "lv": 1,
          "en": "I need to have my hair cut.",
          "vi": "Mình cần đi cắt tóc."
        },
        {
          "lv": 3,
          "en": "I wasn't invited to the wedding, but I was asked to send money.",
          "vi": "Mình không được mời đám cưới, nhưng được nhắc gửi tiền mừng."
        },
        {
          "lv": 3,
          "en": "My motorbike is being fixed, so I'm discovering what legs are for.",
          "vi": "Xe máy mình đang được sửa, nên mình đang khám phá xem chân dùng để làm gì."
        },
        {
          "lv": 3,
          "en": "The cake was eaten before the birthday girl arrived.",
          "vi": "Bánh bị ăn hết trước khi chủ nhân bữa tiệc sinh nhật tới."
        },
        {
          "lv": 3,
          "en": "It is said that hard work pays off, but I haven't been paid yet.",
          "vi": "Người ta nói chăm chỉ sẽ được đền đáp, mà mình thì chưa được trả lương."
        },
        {
          "lv": 3,
          "en": "I got caught in the rain, and my hair was ruined in five seconds.",
          "vi": "Mình bị mắc mưa, và tóc tai hỏng hết trong năm giây."
        },
        {
          "lv": 3,
          "en": "All the decisions are made by my boss, and all the mistakes are made by me.",
          "vi": "Mọi quyết định là do sếp đưa ra, còn mọi sai sót là do mình gây ra."
        }
      ]
    },
    {
      "id": "np16",
      "date": "2026-12-24",
      "title": "NP16 - Câu điều kiện (loại 0, 1, 2, 3, mixed)",
      "level": "B1",
      "grammar": {
        "t": "NP16 - Câu điều kiện (loại 0, 1, 2, 3, mixed)",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  "Câu điều kiện = mệnh đề If (điều kiện) + mệnh đề chính (kết quả)",
                  {
                    "t": "Có thể đảo vị trí hai mệnh đề:",
                    "c": [
                      "If + điều kiện, kết quả (có dấu phẩy)",
                      "Kết quả + if + điều kiện (không dấu phẩy)"
                    ]
                  }
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  {
                    "t": "Loại càng cao, điều kiện càng xa thực tế:",
                    "c": [
                      "Loại 0: luôn đúng",
                      "Loại 1: có thể xảy ra",
                      "Loại 2: không có thật ở hiện tại",
                      "Loại 3: đã qua rồi, không sửa được"
                    ]
                  },
                  "Mẹo nhớ: lùi thì mỗi lần đi xa thêm một bước (hiện tại → quá khứ → quá khứ hoàn thành)"
                ]
              },
              {
                "t": "2.3. Vì sao phải phân biệt?",
                "c": [
                  "Tiếng Việt chỉ nói “nếu”, tiếng Anh phải chọn thì theo mức độ thật của điều kiện"
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại NP13: would, could, might dùng nhiều ở mệnh đề kết quả",
                  "Nhớ lại NP05: will cho tương lai khả thi"
                ]
              }
            ]
          },
          {
            "t": "LOẠI 0 (sự thật luôn đúng)",
            "c": [
              {
                "t": "3.1. Công thức",
                "c": [
                  "If + hiện tại đơn, hiện tại đơn"
                ]
              },
              {
                "t": "3.2. Khi nào dùng?",
                "c": [
                  "Chân lý, quy luật khoa học",
                  "Thói quen: lúc nào cũng thế",
                  "When có thể thay If mà nghĩa không đổi"
                ]
              },
              {
                "t": "3.3. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If you heat ice, it melts. (Đun nóng đá thì nó chảy.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If I miss home, I call my mom. (Lúc nào nhớ nhà là mình gọi mẹ.)"
                    ]
                  }
                ]
              },
              {
                "t": "3.4. Dấu hiệu nhận biết",
                "c": [
                  "“Hễ mà ... là ...” / “cứ ... là ...” → loại 0"
                ]
              },
              {
                "t": "3.5. Dùng trong Speaking",
                "c": [
                  "If it rains here, the roads flood quickly."
                ]
              }
            ]
          },
          {
            "t": "LOẠI 1 (có thể xảy ra ở tương lai)",
            "c": [
              {
                "t": "4.1. Công thức",
                "c": [
                  "If + hiện tại đơn, will + V",
                  {
                    "t": "Mệnh đề kết quả có thể dùng:",
                    "c": [
                      "can",
                      "may",
                      "should",
                      "câu mệnh lệnh"
                    ]
                  }
                ]
              },
              {
                "t": "4.2. Khi nào dùng?",
                "c": [
                  "Điều kiện thật sự có thể xảy ra",
                  "Không dùng will trong mệnh đề If",
                  {
                    "t": "if = có thể xảy ra, when = chắc chắn xảy ra: If she calls, ... (chưa chắc gọi) / When she calls, ... (biết là sẽ gọi)",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "4.3. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If the weather is good tomorrow, I will fly solo. (Mai trời đẹp thì mình bay một mình.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If you feel homesick, call your family. (Nếu nhớ nhà thì gọi về đi.)"
                    ]
                  }
                ]
              },
              {
                "t": "4.4. Dấu hiệu nhận biết",
                "c": [
                  "“Nếu ... thì sẽ ...” về tương lai có khả năng xảy ra"
                ]
              },
              {
                "t": "4.5. Dùng trong Speaking",
                "c": [
                  "If I pass the test, I’ll celebrate with my friends."
                ]
              }
            ]
          },
          {
            "t": "LOẠI 2 (không có thật ở hiện tại)",
            "c": [
              {
                "t": "5.1. Công thức",
                "c": [
                  "If + quá khứ đơn, would + V",
                  "Với be, dùng were cho mọi ngôi: If I were you",
                  {
                    "t": "Mệnh đề kết quả cũng dùng được could / might + V: If I had a car, I could drive you home.",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "5.2. Khi nào dùng?",
                "c": [
                  "Điều giả định trái thực tế hiện tại",
                  "Lời khuyên: If I were you, I would ...",
                  "Giả sử ít có khả năng xảy ra ở tương lai"
                ]
              },
              {
                "t": "5.3. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      {
                        "t": "If I had more time, I would visit Bali. (Giả sử có thêm thời gian thì mình sẽ đi Bali.)",
                        "k": "fix",
                        "c": [
                          "Bản gốc dịch “thì mình đã đi Bali”, dễ nhầm sang loại 3 (chuyện đã qua)"
                        ]
                      }
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If I were you, I would call home more often. (Nếu là bạn, mình sẽ gọi về nhà nhiều hơn.)"
                    ]
                  }
                ]
              },
              {
                "t": "5.4. Dấu hiệu nhận biết",
                "c": [
                  "“Nếu bây giờ mà ... thì sẽ ...” nhưng sự thật không phải vậy"
                ]
              },
              {
                "t": "5.5. Dùng trong Speaking",
                "c": [
                  "If I lived closer to home, I’d see my family every weekend."
                ]
              }
            ]
          },
          {
            "t": "LOẠI 3 (đã qua, không sửa được)",
            "c": [
              {
                "t": "6.1. Công thức",
                "c": [
                  "If + quá khứ hoàn thành, would have + V3",
                  {
                    "t": "Mệnh đề kết quả có thể dùng:",
                    "c": [
                      "could have + V3",
                      "might have + V3"
                    ]
                  }
                ]
              },
              {
                "t": "6.2. Khi nào dùng?",
                "c": [
                  "Giả sử ngược lại điều đã xảy ra trong quá khứ",
                  "Tiếc nuối, trách, nhận xét việc đã rồi"
                ]
              },
              {
                "t": "6.3. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If I had studied harder, I would have passed. (Giả sử học chăm hơn thì đã đỗ rồi.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If we had left earlier, we wouldn’t have missed the flight. (Nếu đi sớm hơn thì tụi mình đã không lỡ chuyến bay.)"
                    ]
                  }
                ]
              },
              {
                "t": "6.4. Dấu hiệu nhận biết",
                "c": [
                  "“Giả sử hồi đó ... thì đã ...” kèm sự tiếc nuối"
                ]
              },
              {
                "t": "6.5. Dùng trong Speaking",
                "c": [
                  "If I had known, I would have told you."
                ]
              }
            ]
          },
          {
            "t": "MIXED (trộn hai loại)",
            "c": [
              {
                "t": "7.1. Mixed A: điều kiện QUÁ KHỨ, kết quả HIỆN TẠI",
                "c": [
                  "Công thức: If + quá khứ hoàn thành, would + V",
                  "Ý nghĩa: việc trong quá khứ đã khác thì bây giờ cũng khác",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If I had saved more money, I would be on vacation now. (Giả sử đã dành dụm nhiều hơn thì giờ mình đang đi nghỉ.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If I had chosen another school, I wouldn’t be in Indonesia now. (Nếu đã chọn trường khác thì giờ mình không ở Indonesia.)"
                    ]
                  }
                ]
              },
              {
                "t": "7.2. Mixed B: điều kiện HIỆN TẠI (luôn đúng), kết quả QUÁ KHỨ",
                "c": [
                  "Công thức: If + quá khứ đơn, would have + V3",
                  "Ý nghĩa: vì bản chất hoặc hoàn cảnh hiện tại nên việc trong quá khứ đã khác",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If I weren’t so shy, I would have talked to him yesterday. (Nếu không nhút nhát thì hôm qua mình đã nói chuyện với anh ấy.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If he were a better pilot, he would have landed smoothly. (Nếu anh ấy bay giỏi hơn thì đã hạ cánh mượt.)"
                    ]
                  }
                ]
              },
              {
                "t": "7.3. Cách chọn nhanh",
                "c": [
                  "Hỏi: điều kiện thuộc thời nào, kết quả thuộc thời nào?",
                  "Mixed A: if (quá khứ) + now / today / these days (kết quả hiện tại)",
                  "Mixed B: if (tính cách, trạng thái hiện tại) + yesterday / last week (kết quả quá khứ)"
                ]
              },
              {
                "t": "7.4. Dùng trong Speaking",
                "c": [
                  "If I had stayed home, I’d be with my family now."
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "8.1. Dùng will trong mệnh đề If",
                "c": [
                  "If it will rain, I stay home (SAI) → If it rains, I will stay home"
                ]
              },
              {
                "t": "8.2. Dùng would trong mệnh đề If",
                "c": [
                  "If I would have time, I would go (SAI) → If I had time, I would go"
                ]
              },
              {
                "t": "8.3. Nhầm loại 2 và loại 3",
                "c": [
                  "If I knew, I would have told you (SAI) → If I had known, I would have told you",
                  "Còn thời gian để sửa hay không sửa được, đó là cách chọn loại",
                  {
                    "t": "If + quá khứ đơn, would have + V3 vẫn đúng khi là Mixed B (mục 7.2). Ở đây sai vì “không biết” là chuyện lúc đó, không phải tính cách hay hoàn cảnh hiện tại",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "8.4. If I was thay vì If I were",
                "c": [
                  "Trang trọng và đúng ngữ pháp: If I were you",
                  "Nói thông thường có người nói was, nhưng dùng were là an toàn"
                ]
              },
              {
                "t": "8.5. Nhầm unless",
                "c": [
                  "unless = if ... not: Unless you hurry, you’ll be late. (= If you don’t hurry)",
                  "Không dùng not sau unless: Unless you don’t hurry (SAI)"
                ]
              },
              {
                "t": "8.6. Dịch thẳng “nếu”",
                "c": [
                  "Tiếng Việt chỉ có “nếu”, tiếng Anh phải xem điều kiện có thật hay không để chọn loại"
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "’d có hai nghĩa: ’d + V = would (I’d go), ’d + V3 = had (If I’d known)",
              "would have nói nhanh nghe như /ˈwʊdəv/, could have như /ˈkʊdəv/. Khi viết vẫn là have, KHÔNG viết would of",
              "Nói chuyện hay dùng mỗi vế if là đủ: “Are you coming?” - “If I finish early.”",
              "Khuyên nhẹ nhàng: If I were you, I’d ... nghe dễ chịu hơn You should ...",
              "What if ...? = lỡ mà / nhỡ đâu: What if it rains?"
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "If you heat ice, it ___.",
          "a": "melts",
          "opts": [
            "melted",
            "would melt",
            "melting"
          ],
          "ex": "Sự thật luôn đúng → loại 0: hiện tại đơn ở cả hai vế."
        },
        {
          "lv": 1,
          "q": "If it ___ tomorrow, we will stay home.",
          "a": "rains",
          "opts": [
            "will rain",
            "rained",
            "would rain"
          ],
          "ex": "Loại 1: vế if dùng hiện tại đơn, không dùng will."
        },
        {
          "lv": 1,
          "q": "If I ___ you, I would take the job.",
          "a": "were",
          "opts": [
            "am",
            "be",
            "will be"
          ],
          "ex": "Lời khuyên loại 2: If I were you."
        },
        {
          "lv": 1,
          "q": "If you don't hurry, you ___ the bus.",
          "a": "will miss",
          "opts": [
            "missed",
            "would have missed",
            "missing"
          ],
          "ex": "Loại 1: will + V ở vế kết quả."
        },
        {
          "lv": 1,
          "q": "If I had a million dollars, I ___ my job tomorrow.",
          "a": "would quit",
          "opts": [
            "will quit",
            "quit",
            "would have quit"
          ],
          "ex": "Giả định không thật ở hiện tại → would + V."
        },
        {
          "lv": 1,
          "q": "If I ___ more time, I would cook every day.",
          "a": "had",
          "opts": [
            "have",
            "will have",
            "would have"
          ],
          "ex": "Loại 2: vế if dùng quá khứ đơn."
        },
        {
          "lv": 1,
          "q": "If she had studied, she would ___ the test.",
          "a": "have passed",
          "opts": [
            "pass",
            "passed",
            "has passed"
          ],
          "ex": "Loại 3: would have + V3."
        },
        {
          "lv": 1,
          "q": "If I ___ about the meeting, I would have come.",
          "a": "had known",
          "opts": [
            "know",
            "have known",
            "would know"
          ],
          "ex": "Loại 3: vế if dùng had + V3."
        },
        {
          "lv": 1,
          "q": "If you feel tired, ___ some rest.",
          "a": "get",
          "opts": [
            "getting",
            "got",
            "to get"
          ],
          "ex": "Loại 1: vế kết quả có thể là câu mệnh lệnh."
        },
        {
          "lv": 1,
          "q": "___ you work harder, you'll fail the exam.",
          "a": "Unless",
          "opts": [
            "If",
            "When",
            "Because"
          ],
          "ex": "unless = if ... not: nếu không chăm hơn thì trượt."
        },
        {
          "lv": 1,
          "q": "If my boss calls, I ___ my phone is dead.",
          "a": "will say",
          "opts": [
            "said",
            "would have said",
            "saying"
          ],
          "ex": "Chuyện có thể xảy ra → loại 1."
        },
        {
          "lv": 1,
          "q": "If I drink coffee at night, I ___ (not / sleep) at all. It happens every time.",
          "a": "don't sleep",
          "opts": [],
          "ex": "Lần nào cũng vậy → loại 0: hiện tại đơn."
        },
        {
          "lv": 1,
          "q": "If she ___ (call) me tonight, I will tell her everything.",
          "a": "calls",
          "opts": [],
          "ex": "Loại 1, chủ ngữ she → calls."
        },
        {
          "lv": 1,
          "q": "If I were rich, I would ___ (buy) my mom a house.",
          "a": "buy",
          "opts": [],
          "ex": "would + V nguyên mẫu."
        },
        {
          "lv": 2,
          "q": "If we had left earlier, we ___ the flight.",
          "a": "wouldn't have missed",
          "opts": [
            "wouldn't miss",
            "won't miss",
            "didn't miss"
          ],
          "ex": "Việc đã qua → loại 3."
        },
        {
          "lv": 2,
          "q": "If I ___ his number, I would call him. But I don't have it.",
          "a": "had",
          "opts": [
            "have",
            "had had",
            "would have"
          ],
          "ex": "But I don't have it → trái với hiện tại → loại 2."
        },
        {
          "lv": 2,
          "q": "If I had saved more money last year, I ___ on vacation now.",
          "a": "would be",
          "opts": [
            "would have been",
            "will be",
            "am"
          ],
          "ex": "Điều kiện quá khứ, kết quả now → Mixed A: would + V."
        },
        {
          "lv": 2,
          "q": "If I weren't so shy, I ___ to him at the party last night.",
          "a": "would have talked",
          "opts": [
            "would talk",
            "will talk",
            "had talked"
          ],
          "ex": "Tính cách hiện tại, kết quả last night → Mixed B: would have + V3."
        },
        {
          "lv": 2,
          "q": "Unless you ___ now, you'll be late.",
          "a": "leave",
          "opts": [
            "don't leave",
            "won't leave",
            "will leave"
          ],
          "ex": "unless đã có nghĩa phủ định, không thêm not."
        },
        {
          "lv": 2,
          "q": "If you ___ me earlier, I could have helped you.",
          "a": "had told",
          "opts": [
            "told",
            "tell",
            "would have told"
          ],
          "ex": "could have helped → loại 3 → had + V3."
        },
        {
          "lv": 2,
          "q": "I ___ so tired today if I had gone to bed before 3 a.m.",
          "a": "wouldn't be",
          "opts": [
            "wouldn't have been",
            "won't be",
            "am not"
          ],
          "ex": "Kết quả ở hiện tại (today) → Mixed A."
        },
        {
          "lv": 2,
          "q": "What would you do if you ___ your job?",
          "a": "lost",
          "opts": [
            "lose",
            "will lose",
            "would lose"
          ],
          "ex": "would ... if + quá khứ đơn."
        },
        {
          "lv": 2,
          "q": "If he had asked me nicely, I might ___ yes.",
          "a": "have said",
          "opts": [
            "say",
            "said",
            "had said"
          ],
          "ex": "Loại 3: might have + V3."
        },
        {
          "lv": 2,
          "q": "If I ___ (know) the answer, I would tell you. Sadly, I don't.",
          "a": "knew",
          "opts": [],
          "ex": "Trái với hiện tại → loại 2: quá khứ đơn."
        },
        {
          "lv": 3,
          "q": "A: Why didn't you come to my party? — B: I didn't know about it. If I ___, I ___.",
          "a": "had known / would have come",
          "opts": [
            "knew / would come",
            "had known / would come",
            "would know / would have come"
          ],
          "ex": "Cả hai vế đều là chuyện đã qua → loại 3."
        },
        {
          "lv": 3,
          "q": "A: Are you going out tonight? — B: Maybe. If I ___ early, I ___ you.",
          "a": "finish / will call",
          "opts": [
            "will finish / call",
            "finished / will call",
            "finish / would have called"
          ],
          "ex": "Có thể xảy ra tối nay → loại 1."
        },
        {
          "lv": 3,
          "q": "A: Should I text my ex? — B: If I ___ you, I ___ the phone away.",
          "a": "were / would throw",
          "opts": [
            "am / will throw",
            "were / will throw",
            "had been / would throw"
          ],
          "ex": "Lời khuyên → loại 2: were, would + V."
        },
        {
          "lv": 3,
          "q": "A: You look exhausted. — B: If my neighbor ___ karaoke until 2 a.m., I ___ fine now.",
          "a": "hadn't sung / would be",
          "opts": [
            "didn't sing / would have been",
            "hadn't sung / will be",
            "doesn't sing / would be"
          ],
          "ex": "Chuyện đêm qua, kết quả now → Mixed A."
        },
        {
          "lv": 3,
          "q": "A: He forgot our anniversary again. — B: If he ___ about dates, he ___ it yesterday.",
          "a": "cared / wouldn't have forgotten",
          "opts": [
            "cares / won't forget",
            "had cared / wouldn't forget",
            "would care / wouldn't have forgotten"
          ],
          "ex": "Tính cách hiện tại, kết quả yesterday → Mixed B."
        },
        {
          "lv": 3,
          "q": "Câu nào đúng? ___",
          "a": "If I had time, I would go.",
          "opts": [
            "If I would have time, I would go.",
            "If I have time, I would have gone.",
            "If I will have time, I will go."
          ],
          "ex": "Không dùng will / would trong vế if."
        },
        {
          "lv": 3,
          "q": "“I didn't bring an umbrella, so I got wet.” = If I ___.",
          "a": "had brought an umbrella, I wouldn't have got wet",
          "opts": [
            "brought an umbrella, I wouldn't get wet",
            "had brought an umbrella, I would have got wet",
            "bring an umbrella, I won't get wet"
          ],
          "ex": "Chuyện đã qua → loại 3, đảo ngược sự thật."
        },
        {
          "lv": 3,
          "q": "If I ___ (be) born rich, I would be sleeping right now instead of answering emails.",
          "a": "had been",
          "opts": [],
          "ex": "Sinh ra là chuyện quá khứ, kết quả right now → Mixed A: had been."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "If it rains, I will stay home.",
          "vi": "Nếu trời mưa thì mình ở nhà."
        },
        {
          "lv": 1,
          "en": "If I were you, I would take the job.",
          "vi": "Nếu là bạn thì mình nhận việc đó."
        },
        {
          "lv": 1,
          "en": "If I miss home, I call my mom.",
          "vi": "Hễ nhớ nhà là mình gọi cho mẹ."
        },
        {
          "lv": 1,
          "en": "Call me if you need anything.",
          "vi": "Cần gì thì gọi mình nhé."
        },
        {
          "lv": 1,
          "en": "If I had more time, I would travel more.",
          "vi": "Nếu có nhiều thời gian hơn thì mình sẽ đi du lịch nhiều hơn."
        },
        {
          "lv": 1,
          "en": "If I had known, I would have told you.",
          "vi": "Nếu biết thì mình đã nói với bạn rồi."
        },
        {
          "lv": 3,
          "en": "If I got paid for overthinking, I would be a millionaire by now.",
          "vi": "Nếu nghĩ nhiều mà được trả tiền thì giờ mình thành triệu phú rồi."
        },
        {
          "lv": 3,
          "en": "If I had gone to bed earlier, I wouldn't be on my third coffee now.",
          "vi": "Nếu tối qua ngủ sớm hơn thì giờ mình đâu phải uống tới ly cà phê thứ ba."
        },
        {
          "lv": 3,
          "en": "If my aunt asks about marriage again, I will ask about her pension.",
          "vi": "Dì mà hỏi chuyện cưới xin nữa thì mình hỏi lại chuyện lương hưu của dì."
        },
        {
          "lv": 3,
          "en": "If I weren't so polite, I would have left that meeting an hour ago.",
          "vi": "Nếu mình không lịch sự thế này thì mình đã bỏ họp ra về từ một tiếng trước rồi."
        },
        {
          "lv": 3,
          "en": "If we had left on time, we wouldn't have missed the flight.",
          "vi": "Nếu đi đúng giờ thì tụi mình đã không lỡ chuyến bay."
        },
        {
          "lv": 3,
          "en": "Unless the salary goes up, my motivation will stay exactly where it is.",
          "vi": "Lương mà không tăng thì động lực của mình cũng đứng yên tại chỗ."
        }
      ]
    },
    {
      "id": "np17",
      "date": "2026-12-28",
      "title": "NP17 - Câu ước (wish, if only)",
      "level": "B1",
      "grammar": {
        "t": "NP17 - Câu ước (wish, if only)",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  "Câu ước = nói về điều KHÔNG có thật, hoặc rất khó xảy ra",
                  "Giống câu điều kiện loại 2, 3: lùi thì về sau một bậc"
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  "Ước về hiện tại → dùng quá khứ đơn",
                  "Ước về quá khứ → dùng quá khứ hoàn thành",
                  "Ước về tương lai → dùng would",
                  "Mẹo nhớ: ước điều gì cũng “lùi một bậc” so với thời điểm đang nói"
                ]
              },
              {
                "t": "2.3. Vì sao phải phân biệt?",
                "c": [
                  "Tiếng Việt chỉ nói “ước gì”, tiếng Anh phải chọn thì theo mốc thời gian của điều ước"
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại NP16: loại 2, 3 dùng cùng cách lùi thì"
                ]
              }
            ]
          },
          {
            "t": "WISH (ước)",
            "c": [
              {
                "t": "3.1. Ước về hiện tại",
                "c": [
                  "Công thức: S + wish + S + quá khứ đơn",
                  "Với be dùng were: I wish I were",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I wish I lived closer to home. (Giá mà mình ở gần nhà hơn.)"
                    ]
                  }
                ]
              },
              {
                "t": "3.2. Ước về quá khứ",
                "c": [
                  "Công thức: S + wish + S + had + V3",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I wish I had studied English earlier. (Giá mà hồi đó mình học tiếng Anh sớm hơn.)"
                    ]
                  }
                ]
              },
              {
                "t": "3.3. Ước về tương lai / mong thay đổi",
                "c": [
                  "Công thức: S + wish + S + would / could + V",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I wish it would stop raining. (Giá mà trời tạnh mưa.)"
                    ]
                  }
                ]
              },
              {
                "t": "3.4. Dấu hiệu nhận biết",
                "c": [
                  "“Giá mà / ước gì” + điều hiện tại không như mong muốn → wish"
                ]
              },
              {
                "t": "3.5. Dùng trong Speaking",
                "c": [
                  "I wish I could go home for the holidays."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "wish + would dùng khi muốn người khác hoặc sự việc thay đổi, KHÔNG dùng với chính mình"
                ]
              },
              {
                "t": "Có ngoại lệ",
                "c": [
                  "Chủ ngữ hai vế giống nhau thì dùng could: I wish I could swim better. (KHÔNG: I wish I would swim)"
                ]
              }
            ]
          },
          {
            "t": "IF ONLY (giá mà chỉ cần)",
            "c": [
              {
                "t": "4.1. Công thức",
                "c": [
                  "If only + quá khứ đơn (hiện tại)",
                  "If only + had + V3 (quá khứ)",
                  "If only + would / could + V (tương lai)"
                ]
              },
              {
                "t": "4.2. Khi nào dùng?",
                "c": [
                  "Giống wish nhưng cảm xúc mạnh hơn, tiếc nuối hơn"
                ]
              },
              {
                "t": "4.3. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If only I had more time here. (Giá mà mình có thêm thời gian ở đây.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "If only I had called her earlier. (Giá mà mình gọi cho cô ấy sớm hơn.)"
                    ]
                  }
                ]
              },
              {
                "t": "4.4. Dùng trong Speaking",
                "c": [
                  "If only I could see my family right now."
                ]
              }
            ]
          },
          {
            "t": "WOULD RATHER (thà ... còn hơn)",
            "c": [
              {
                "t": "5.1. Công thức",
                "c": [
                  "Cùng chủ ngữ: S + would rather + V (+ than + V)",
                  "Khác chủ ngữ, hiện tại: S + would rather + S + quá khứ đơn",
                  "Khác chủ ngữ, quá khứ: S + would rather + S + had + V3",
                  {
                    "t": "Phủ định: would rather not + V: I’d rather not talk about it. (KHÔNG: I’d rather don’t talk)",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "5.2. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I would rather stay in than go out. (Mình thích ở nhà hơn là ra ngoài.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I’d rather you called me later. (Mình muốn bạn gọi sau hơn.)"
                    ]
                  }
                ]
              },
              {
                "t": "5.3. Dùng trong Speaking",
                "c": [
                  "I’d rather eat at home tonight."
                ]
              }
            ]
          },
          {
            "t": "IT’S TIME (đã đến lúc)",
            "c": [
              {
                "t": "6.1. Công thức",
                "c": [
                  "It’s time + S + quá khứ đơn",
                  "It’s time + to V (nói chung, không nhắm chủ ngữ)",
                  {
                    "t": "Dùng quá khứ đơn nhưng nghĩa là BÂY GIỜ: việc này đáng lẽ phải làm rồi. Muốn nói rõ ai mà vẫn dùng to V: It’s time for us to go.",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "6.2. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "It’s time we went home. (Đã đến lúc tụi mình về rồi.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "It’s time to go. (Đến giờ đi rồi.)"
                    ]
                  }
                ]
              },
              {
                "t": "6.3. Dùng trong Speaking",
                "c": [
                  "It’s time you got some rest."
                ]
              }
            ]
          },
          {
            "t": "AS IF / AS THOUGH (cứ như là)",
            "c": [
              {
                "t": "7.1. Công thức",
                "c": [
                  "Không có thật, hiện tại: as if + quá khứ đơn",
                  "Không có thật, quá khứ: as if + had + V3",
                  {
                    "t": "Có thật, có khả năng đúng: as if + thì bình thường (hiện tại đơn, hiện tại hoàn thành...)",
                    "k": "fix",
                    "c": [
                      "Bản gốc chỉ ghi “hiện tại đơn”, nhưng ví dụ bên dưới dùng hiện tại hoàn thành (hasn’t slept, I’ve lived)"
                    ]
                  }
                ]
              },
              {
                "t": "7.2. Ví dụ",
                "c": [
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "He talks as if he were the boss. (Anh ấy nói như thể là sếp.)"
                    ]
                  },
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "She looks as if she hasn’t slept. (Trông cô ấy như chưa ngủ.)"
                    ]
                  }
                ]
              },
              {
                "t": "7.3. Dùng trong Speaking",
                "c": [
                  "It feels as if I’ve lived here for years."
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "8.1. Chia hiện tại sau wish",
                "c": [
                  "I wish I have more time (SAI) → I wish I had more time"
                ]
              },
              {
                "t": "8.2. Quên were",
                "c": [
                  "I wish I was taller (thường gặp khi nói) → I wish I were taller (chuẩn)"
                ]
              },
              {
                "t": "8.3. Nhầm wish hiện tại và quá khứ",
                "c": [
                  "I wish I studied harder last year (SAI) → I wish I had studied harder last year"
                ]
              },
              {
                "t": "8.4. Dùng wish + would cho chính mình",
                "c": [
                  "I wish I would pass (SAI) → I hope I pass"
                ]
              },
              {
                "t": "8.5. Nhầm wish và hope",
                "c": [
                  "hope = hy vọng điều có thể xảy ra, dùng thì thường: I hope you feel better.",
                  "wish = tiếc vì không có thật, dùng thì lùi: I wish you felt better.",
                  {
                    "t": "wish + người + danh từ = lời chúc: I wish you luck. / We wish you a happy new year. Chúc bằng cả câu thì dùng hope: I hope you have a great trip.",
                    "k": "tip"
                  }
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "I wish! đứng một mình = ước gì được vậy: “Are you on holiday?” - “I wish!”",
              "’d trong I’d rather là would, trong I wish I’d known là had",
              "Từ chối khéo: I wish I could, but ... (Mình cũng muốn lắm, nhưng ...)",
              "It’s about time! = cuối cùng cũng chịu làm rồi (hơi trách yêu)",
              "Nói chuyện thường ngày hay dùng like thay as if: He talks like he’s the boss."
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "I wish I ___ more money.",
          "a": "had",
          "opts": [
            "have",
            "will have",
            "having"
          ],
          "ex": "Ước về hiện tại → quá khứ đơn."
        },
        {
          "lv": 1,
          "q": "I wish I ___ taller.",
          "a": "were",
          "opts": [
            "am",
            "be",
            "will be"
          ],
          "ex": "Ước về hiện tại, be → were."
        },
        {
          "lv": 1,
          "q": "I wish it ___ raining. My clothes have been wet since Monday.",
          "a": "would stop",
          "opts": [
            "stops",
            "will stop",
            "stop"
          ],
          "ex": "Mong sự việc thay đổi → wish + would + V."
        },
        {
          "lv": 1,
          "q": "I ___ you feel better soon.",
          "a": "hope",
          "opts": [
            "wish",
            "would rather",
            "if only"
          ],
          "ex": "Điều có thể xảy ra, dùng thì thường → hope."
        },
        {
          "lv": 1,
          "q": "If only I ___ closer to home.",
          "a": "lived",
          "opts": [
            "live",
            "will live",
            "living"
          ],
          "ex": "If only về hiện tại → quá khứ đơn."
        },
        {
          "lv": 1,
          "q": "I would rather ___ at home tonight.",
          "a": "stay",
          "opts": [
            "to stay",
            "staying",
            "stayed"
          ],
          "ex": "Cùng chủ ngữ: would rather + V nguyên mẫu."
        },
        {
          "lv": 1,
          "q": "It's time ___ to bed.",
          "a": "to go",
          "opts": [
            "going",
            "go",
            "went"
          ],
          "ex": "It's time + to V."
        },
        {
          "lv": 1,
          "q": "It's time we ___ home.",
          "a": "went",
          "opts": [
            "go",
            "going",
            "will go"
          ],
          "ex": "It's time + S + quá khứ đơn."
        },
        {
          "lv": 1,
          "q": "He talks as if he ___ the boss. He started on Tuesday.",
          "a": "were",
          "opts": [
            "be",
            "being",
            "will be"
          ],
          "ex": "Không có thật → as if + quá khứ, be → were."
        },
        {
          "lv": 1,
          "q": "I'd rather eat at home ___ go out.",
          "a": "than",
          "opts": [
            "then",
            "that",
            "or"
          ],
          "ex": "would rather + V + than + V."
        },
        {
          "lv": 1,
          "q": "I wish I ___ play the guitar.",
          "a": "could",
          "opts": [
            "can",
            "will",
            "may"
          ],
          "ex": "Ước có khả năng ở hiện tại → could."
        },
        {
          "lv": 1,
          "q": "I wish I ___ (know) the answer.",
          "a": "knew",
          "opts": [],
          "ex": "Ước về hiện tại → quá khứ đơn: knew."
        },
        {
          "lv": 1,
          "q": "If only today ___ (be) Friday.",
          "a": "were/was",
          "opts": [],
          "ex": "If only về hiện tại; were là chuẩn, was gặp khi nói."
        },
        {
          "lv": 1,
          "q": "I would rather ___ (sleep) than go to that meeting.",
          "a": "sleep",
          "opts": [],
          "ex": "would rather + V nguyên mẫu."
        },
        {
          "lv": 2,
          "q": "I wish I ___ harder last year.",
          "a": "had studied",
          "opts": [
            "studied",
            "study",
            "would study"
          ],
          "ex": "last year → ước về quá khứ → had + V3."
        },
        {
          "lv": 2,
          "q": "I wish my neighbor ___ singing at midnight. He won't.",
          "a": "would stop",
          "opts": [
            "will stop",
            "stops",
            "had stopped"
          ],
          "ex": "Muốn người khác thay đổi → would + V."
        },
        {
          "lv": 2,
          "q": "I ate the whole cake. If only I ___ it.",
          "a": "hadn't seen",
          "opts": [
            "didn't see",
            "don't see",
            "wouldn't see"
          ],
          "ex": "Tiếc việc đã qua → had + V3."
        },
        {
          "lv": 2,
          "q": "I'd rather you ___ me after work, not during the meeting.",
          "a": "called",
          "opts": [
            "call",
            "to call",
            "calling"
          ],
          "ex": "Khác chủ ngữ, hiện tại → quá khứ đơn."
        },
        {
          "lv": 2,
          "q": "I'd rather ___ about my salary at dinner.",
          "a": "not talk",
          "opts": [
            "don't talk",
            "not to talk",
            "not talking"
          ],
          "ex": "Phủ định: would rather not + V."
        },
        {
          "lv": 2,
          "q": "It's high time you ___ looking for a job, said every aunt at Tet.",
          "a": "started",
          "opts": [
            "start",
            "to start",
            "will start"
          ],
          "ex": "It's (high) time + S + quá khứ đơn."
        },
        {
          "lv": 2,
          "q": "She spends money as if she ___ rich. Her bank account disagrees.",
          "a": "were",
          "opts": [
            "had been",
            "be",
            "will be"
          ],
          "ex": "Không có thật ở hiện tại → were."
        },
        {
          "lv": 2,
          "q": "I ___ I can come on Friday. I'll check my schedule.",
          "a": "hope",
          "opts": [
            "wish",
            "would rather",
            "if only"
          ],
          "ex": "Còn khả năng xảy ra → hope + hiện tại."
        },
        {
          "lv": 2,
          "q": "He looks as if he ___ a ghost. It was just his electricity bill.",
          "a": "had seen",
          "opts": [
            "sees",
            "would see",
            "see"
          ],
          "ex": "Không có thật, việc xảy ra trước đó → as if + had + V3."
        },
        {
          "lv": 2,
          "q": "I wish I ___ (not / send) that message last night.",
          "a": "hadn't sent/had not sent",
          "opts": [],
          "ex": "last night → had + V3, phủ định hadn't sent."
        },
        {
          "lv": 3,
          "q": "A: Can you come to Da Nang with us? — B: I wish I ___, but I have to work.",
          "a": "could",
          "opts": [
            "can",
            "would",
            "had"
          ],
          "ex": "Từ chối khéo: I wish I could. Không dùng would cho chính mình."
        },
        {
          "lv": 3,
          "q": "A: How was the exam? — B: Terrible. I wish I ___ more and ___ less.",
          "a": "had studied / slept",
          "opts": [
            "studied / slept",
            "study / sleep",
            "would study / sleep"
          ],
          "ex": "Bài thi đã xong → had + V3 (had studied and slept)."
        },
        {
          "lv": 3,
          "q": "A: Do you mind if I smoke? — B: I'd rather you ___.",
          "a": "didn't",
          "opts": [
            "don't",
            "not",
            "won't"
          ],
          "ex": "Khác chủ ngữ, hiện tại → quá khứ đơn: didn't."
        },
        {
          "lv": 3,
          "q": "A: I have an interview tomorrow. — B: I ___ you get the job! I ___ you luck.",
          "a": "hope / wish",
          "opts": [
            "wish / hope",
            "wish / wish",
            "hope / hope"
          ],
          "ex": "hope + câu (có thể xảy ra); wish + người + danh từ = chúc."
        },
        {
          "lv": 3,
          "q": "A: Is he really a doctor? — B: No, he just talks as if he ___ everything.",
          "a": "knew",
          "opts": [
            "had known",
            "would know",
            "know"
          ],
          "ex": "Không có thật ở hiện tại → quá khứ đơn."
        },
        {
          "lv": 3,
          "q": "Câu nào đúng? ___",
          "a": "I wish I had more free time.",
          "opts": [
            "I wish I have more free time.",
            "I wish I will have more free time.",
            "I wish I would have more free time."
          ],
          "ex": "Ước về hiện tại → quá khứ đơn; không dùng would cho chính mình."
        },
        {
          "lv": 3,
          "q": "“I didn't buy that house in 2015, and I regret it.” = I wish I ___ it.",
          "a": "had bought",
          "opts": [
            "bought",
            "would buy",
            "have bought"
          ],
          "ex": "Tiếc việc năm 2015 → had + V3."
        },
        {
          "lv": 3,
          "q": "A: You told Mom about my ex? — B: Sorry. — A: I'd rather you ___ her.",
          "a": "hadn't told",
          "opts": [
            "don't tell",
            "wouldn't tell",
            "not tell"
          ],
          "ex": "Việc đã xảy ra, khác chủ ngữ → had + V3."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "I wish I had more time.",
          "vi": "Ước gì mình có nhiều thời gian hơn."
        },
        {
          "lv": 1,
          "en": "I wish it would stop raining.",
          "vi": "Giá mà trời tạnh mưa."
        },
        {
          "lv": 1,
          "en": "I hope you feel better soon.",
          "vi": "Mong bạn mau khỏe."
        },
        {
          "lv": 1,
          "en": "I'd rather stay home tonight.",
          "vi": "Tối nay mình thích ở nhà hơn."
        },
        {
          "lv": 1,
          "en": "It's time to go home.",
          "vi": "Đến giờ về rồi."
        },
        {
          "lv": 1,
          "en": "If only I could sleep all day.",
          "vi": "Giá mà mình được ngủ cả ngày."
        },
        {
          "lv": 3,
          "en": "I wish my salary grew as fast as my to-do list.",
          "vi": "Ước gì lương mình tăng nhanh như danh sách việc phải làm."
        },
        {
          "lv": 3,
          "en": "I wish I hadn't checked my bank account before lunch.",
          "vi": "Giá mà mình đừng xem số dư tài khoản trước bữa trưa."
        },
        {
          "lv": 3,
          "en": "He gives dating advice as if he weren't single.",
          "vi": "Anh ấy tư vấn tình cảm cứ như thể mình không độc thân vậy."
        },
        {
          "lv": 3,
          "en": "I'd rather be alone than explain my life to my relatives.",
          "vi": "Mình thà ở một mình còn hơn phải giải thích đời mình với họ hàng."
        },
        {
          "lv": 3,
          "en": "It's time we talked about who keeps eating my yogurt.",
          "vi": "Đến lúc tụi mình phải nói chuyện xem ai cứ ăn sữa chua của mình rồi."
        },
        {
          "lv": 3,
          "en": "If only I had said that during the argument, not in the shower.",
          "vi": "Giá mà mình nói được câu đó lúc đang cãi nhau, chứ không phải lúc đang tắm."
        }
      ]
    },
    {
      "id": "np18",
      "date": "2026-12-31",
      "title": "NP18 - Mệnh đề quan hệ (xác định, không xác định, rút gọn)",
      "level": "B1",
      "grammar": {
        "t": "NP18 - Mệnh đề quan hệ (xác định, không xác định, rút gọn)",
        "c": [
          "Note",
          {
            "t": "Tổng quan",
            "c": [
              {
                "t": "2.1. Bản chất",
                "c": [
                  "Mệnh đề quan hệ = mệnh đề phụ bổ sung thông tin cho danh từ đứng ngay trước",
                  {
                    "t": "Được nối bằng từ quan hệ:",
                    "c": [
                      "who",
                      "whom",
                      "which",
                      "that",
                      "whose",
                      "where",
                      "when",
                      "why"
                    ]
                  }
                ]
              },
              {
                "t": "2.2. Hiểu đơn giản",
                "c": [
                  "Từ quan hệ = “keo dán” nối danh từ với phần giải thích nó",
                  "Tiếng Việt hay dùng “mà / người / cái” để nối",
                  "Mẹo nhớ: nhìn danh từ đứng trước là người, vật, nơi chốn hay thời gian để chọn từ"
                ]
              },
              {
                "t": "2.3. Vì sao phải phân biệt?",
                "c": [
                  "Chọn sai từ quan hệ hoặc thừa tân ngữ là lỗi rất hay gặp"
                ]
              },
              {
                "t": "2.4. Liên hệ bài cũ",
                "c": [
                  "Nhớ lại NP14 và NP15: V-ing và V3 có mặt trong phần rút gọn mệnh đề"
                ]
              }
            ]
          },
          {
            "t": "ĐẠI TỪ QUAN HỆ (who, whom, which, that, whose)",
            "c": [
              {
                "t": "3.1. WHO (thay người, làm chủ ngữ)",
                "c": [
                  "Công thức: người + who + V",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The instructor who teaches me is strict. (Thầy dạy mình rất nghiêm.)"
                    ]
                  }
                ]
              },
              {
                "t": "3.2. WHOM (thay người, làm tân ngữ)",
                "c": [
                  "Công thức: người + whom + S + V",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The friend whom I met here is Indonesian. (Bạn mình gặp ở đây là người Indonesia.)"
                    ]
                  },
                  {
                    "t": "whom khá trang trọng. Nói thường ngày hay dùng who hoặc bỏ luôn: The friend (who) I met here is Indonesian.",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "3.3. WHICH (thay vật)",
                "c": [
                  "Công thức: vật + which + V / S + V",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The plane which I fly is small. (Chiếc máy bay mình lái rất nhỏ.)"
                    ]
                  }
                ]
              },
              {
                "t": "3.4. THAT (thay người hoặc vật)",
                "c": [
                  "Chỉ dùng trong mệnh đề xác định",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The food that she cooks is delicious. (Món cô ấy nấu rất ngon.)"
                    ]
                  }
                ]
              },
              {
                "t": "3.5. WHOSE (sở hữu)",
                "c": [
                  "Công thức: danh từ + whose + danh từ + V",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The student whose bag was lost is upset. (Bạn học sinh mất túi đang rất buồn.)"
                    ]
                  },
                  {
                    "t": "whose dùng được cho cả vật, và sau danh từ có thể là S + V: a house whose roof is red / the friend whose car I borrowed",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "3.6. Dấu hiệu nhận biết",
                "c": [
                  "Trước là người → who / whom",
                  "Trước là vật → which",
                  "Có “của” → whose"
                ]
              },
              {
                "t": "3.7. Dùng trong Speaking",
                "c": [
                  "The people who live here are really friendly."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "Khi từ quan hệ là tân ngữ, có thể bỏ trong mệnh đề xác định: The food (that) she cooks is good."
                ]
              }
            ]
          },
          {
            "t": "TRẠNG TỪ QUAN HỆ (where, when, why)",
            "c": [
              {
                "t": "4.1. WHERE (thay nơi chốn)",
                "c": [
                  "Công thức: nơi chốn + where + S + V",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The town where I live is very hot. (Thị trấn mình ở rất nóng.)"
                    ]
                  }
                ]
              },
              {
                "t": "4.2. WHEN (thay thời gian)",
                "c": [
                  "Công thức: thời gian + when + S + V",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "I remember the day when I left home. (Mình nhớ ngày rời nhà.)"
                    ]
                  }
                ]
              },
              {
                "t": "4.3. WHY (thay lý do)",
                "c": [
                  "Công thức: the reason + why + S + V",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "That’s the reason why I called. (Đó là lý do mình gọi.)"
                    ]
                  }
                ]
              },
              {
                "t": "4.4. Dấu hiệu nhận biết",
                "c": [
                  "Sau where / when / why là một câu đầy đủ (có chủ ngữ)",
                  "Sau who / which thì thiếu chủ ngữ hoặc tân ngữ"
                ]
              },
              {
                "t": "4.5. Dùng trong Speaking",
                "c": [
                  "This is the place where I train every day."
                ]
              }
            ]
          },
          {
            "t": "XÁC ĐỊNH vs KHÔNG XÁC ĐỊNH",
            "c": [
              {
                "t": "5.1. Mệnh đề xác định",
                "c": [
                  {
                    "t": "Nghĩa: không thể thiếu, vì phải có nó mới biết đang nói ai / cái nào (bản gốc ghi “cần thiếu để biết”)",
                    "k": "fix"
                  },
                  "Không có dấu phẩy",
                  "Dùng được that",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The man who sits there is my teacher. (Ông ngồi ở đó là thầy mình.)"
                    ]
                  }
                ]
              },
              {
                "t": "5.2. Mệnh đề không xác định",
                "c": [
                  "Nghĩa: chỉ thêm thông tin, bỏ đi câu vẫn đủ nghĩa",
                  "Có dấu phẩy hai bên",
                  "KHÔNG dùng that",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "My teacher, who is from Jakarta, is very kind. (Thầy mình, người Jakarta, rất tử tế.)"
                    ]
                  }
                ]
              },
              {
                "t": "5.3. Which cả mệnh đề",
                "c": [
                  "which thay cả câu đứng trước, luôn có dấu phẩy",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The flight was delayed, which made me late. (Chuyến bay bị trễ, điều làm mình đến muộn.)"
                    ]
                  }
                ]
              },
              {
                "t": "5.4. Cách phân biệt nhanh",
                "c": [
                  "Hỏi: bỏ mệnh đề đi có còn biết đang nói ai không? Còn biết → không xác định",
                  "Tên riêng, my / his / her + danh từ, danh từ duy nhất → thường không xác định"
                ]
              },
              {
                "t": "5.5. Dùng trong Speaking",
                "c": [
                  "My roommate, who is from Bali, cooks really well."
                ]
              }
            ]
          },
          {
            "t": "RÚT GỌN MỆNH ĐỀ QUAN HỆ",
            "c": [
              {
                "t": "6.1. Rút gọn bằng V-ing (chủ động)",
                "c": [
                  "Bỏ who / which / that, đổi động từ sang V-ing",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The man who sits there → The man sitting there. (Ông ngồi ở đó.)"
                    ]
                  }
                ]
              },
              {
                "t": "6.2. Rút gọn bằng V3 (bị động)",
                "c": [
                  "Bỏ who / which / that + be, giữ V3",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "The food which is cooked here → The food cooked here. (Món nấu ở đây.)"
                    ]
                  }
                ]
              },
              {
                "t": "6.3. Rút gọn bằng to V",
                "c": [
                  "Dùng sau the first / the last / the only / số thứ tự",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      {
                        "t": "He was the first person who landed → He was the first person to land. (Anh ấy là người đầu tiên hạ cánh.)",
                        "k": "fix",
                        "c": [
                          "Bản gốc dịch “Anh phải là người đầu tiên hạ cánh”"
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "t": "6.4. Rút gọn bằng cụm danh từ",
                "c": [
                  "Khi mệnh đề có be + danh từ, bỏ who is, giữ cụm danh từ",
                  {
                    "t": "Ví dụ:",
                    "c": [
                      "My teacher, who is a pilot → My teacher, a pilot."
                    ]
                  }
                ]
              },
              {
                "t": "6.5. Dùng trong Speaking",
                "c": [
                  "The people living here are friendly."
                ]
              },
              {
                "t": "Fact",
                "c": [
                  "Chỉ rút gọn được khi từ quan hệ làm chủ ngữ của mệnh đề"
                ]
              }
            ]
          },
          {
            "t": "Lưu ý và lỗi hay gặp",
            "c": [
              {
                "t": "7.1. Thừa đại từ sau từ quan hệ",
                "c": [
                  "The man who he sits there (SAI) → The man who sits there",
                  {
                    "t": "Tân ngữ cũng không được lặp lại: The food that she cooks it is good (SAI) → The food that she cooks is good",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "7.2. Chọn sai who / which",
                "c": [
                  "The plane who I fly (SAI) → The plane which I fly"
                ]
              },
              {
                "t": "7.3. Dùng that trong mệnh đề không xác định",
                "c": [
                  "My teacher, that is kind (SAI) → My teacher, who is kind"
                ]
              },
              {
                "t": "7.4. Quên dấu phẩy của mệnh đề không xác định",
                "c": [
                  "My roommate who is from Bali cooks well (SAI ý) → My roommate, who is from Bali, cooks well"
                ]
              },
              {
                "t": "7.5. Nhầm where với which",
                "c": [
                  "The town which I live (SAI) → The town where I live",
                  "The town which I like (ĐÚNG, vì which làm tân ngữ)",
                  {
                    "t": "Thêm giới từ in thì which lại đúng: The town which I live in = The town where I live",
                    "k": "tip"
                  }
                ]
              },
              {
                "t": "7.6. Rút gọn sai",
                "c": [
                  "The food cooking here (SAI) → The food cooked here",
                  "Chủ động dùng V-ing, bị động dùng V3"
                ]
              }
            ]
          },
          {
            "t": "Hay nhầm khi nói",
            "k": "tip",
            "c": [
              "whose và who’s đọc giống hệt nhau /huːz/: whose = của người đó, who’s = who is / who has",
              "that trong mệnh đề quan hệ đọc lướt /ðət/, không nhấn",
              "Mệnh đề không xác định: khi nói phải ngắt hơi ở chỗ có dấu phẩy",
              "Quên tên đồ vật thì tả: It’s the thing that you use to open bottles.",
              "Nói chuyện hay bỏ luôn từ quan hệ làm tân ngữ: the guy I told you about, the movie we watched"
            ]
          }
        ]
      },
      "quiz": [
        {
          "lv": 1,
          "q": "The woman ___ lives next door is a nurse.",
          "a": "who",
          "opts": [
            "which",
            "whose",
            "where"
          ],
          "ex": "Người, làm chủ ngữ → who."
        },
        {
          "lv": 1,
          "q": "The phone ___ I bought last week is already broken.",
          "a": "which",
          "opts": [
            "who",
            "whose",
            "where"
          ],
          "ex": "Vật → which."
        },
        {
          "lv": 1,
          "q": "This is the café ___ we first met.",
          "a": "where",
          "opts": [
            "which",
            "who",
            "whose"
          ],
          "ex": "Nơi chốn, sau đó là câu đủ → where."
        },
        {
          "lv": 1,
          "q": "I remember the day ___ I got my first salary. It was a short day.",
          "a": "when",
          "opts": [
            "where",
            "who",
            "whose"
          ],
          "ex": "Thời gian → when."
        },
        {
          "lv": 1,
          "q": "That's the reason ___ I'm late.",
          "a": "why",
          "opts": [
            "which",
            "where",
            "who"
          ],
          "ex": "the reason → why."
        },
        {
          "lv": 1,
          "q": "The man ___ car was stolen is very upset.",
          "a": "whose",
          "opts": [
            "who",
            "which",
            "whom"
          ],
          "ex": "Xe của người đàn ông → whose + danh từ."
        },
        {
          "lv": 1,
          "q": "The food ___ she cooks is delicious.",
          "a": "that",
          "opts": [
            "who",
            "where",
            "whose"
          ],
          "ex": "Vật, mệnh đề xác định → that."
        },
        {
          "lv": 1,
          "q": "My mother, ___ is sixty, goes to the gym more than I do.",
          "a": "who",
          "opts": [
            "that",
            "which",
            "whom"
          ],
          "ex": "Có dấu phẩy, chỉ người → who, không dùng that."
        },
        {
          "lv": 1,
          "q": "The man ___ there is my boss. Act busy.",
          "a": "sitting",
          "opts": [
            "sits",
            "sat",
            "is sitting"
          ],
          "ex": "Rút gọn chủ động → V-ing."
        },
        {
          "lv": 1,
          "q": "The bread ___ here is really good.",
          "a": "made",
          "opts": [
            "making",
            "makes",
            "is made"
          ],
          "ex": "Rút gọn bị động → V3."
        },
        {
          "lv": 1,
          "q": "She was the first person ___.",
          "a": "to arrive",
          "opts": [
            "arrive",
            "arrived",
            "arrives"
          ],
          "ex": "Sau the first → to V."
        },
        {
          "lv": 1,
          "q": "The people ___ (live) upstairs are very noisy. (rút gọn)",
          "a": "living",
          "opts": [],
          "ex": "Chủ động → V-ing."
        },
        {
          "lv": 1,
          "q": "The photos ___ (take) in Hoi An are beautiful. (rút gọn)",
          "a": "taken",
          "opts": [],
          "ex": "Bị động → V3: taken."
        },
        {
          "lv": 1,
          "q": "He is always the last person ___ (leave) the office.",
          "a": "to leave",
          "opts": [],
          "ex": "Sau the last → to V."
        },
        {
          "lv": 2,
          "q": "The town ___ I like most is Da Lat.",
          "a": "which",
          "opts": [
            "where",
            "who",
            "when"
          ],
          "ex": "like thiếu tân ngữ → which, không phải where."
        },
        {
          "lv": 2,
          "q": "The hotel ___ we stayed last month was very clean.",
          "a": "where",
          "opts": [
            "which",
            "that",
            "whose"
          ],
          "ex": "Sau đó là câu đủ, không có giới từ in / at → where."
        },
        {
          "lv": 2,
          "q": "He was late again, ___ surprised nobody.",
          "a": "which",
          "opts": [
            "that",
            "what",
            "who"
          ],
          "ex": "Thay cả câu đứng trước, có dấu phẩy → which."
        },
        {
          "lv": 2,
          "q": "Da Nang, ___ is famous for its beaches, is getting crowded.",
          "a": "which",
          "opts": [
            "that",
            "where",
            "who"
          ],
          "ex": "Tên riêng, có dấu phẩy, thiếu chủ ngữ → which."
        },
        {
          "lv": 2,
          "q": "The guy ___ I met on the app looks nothing like his photos.",
          "a": "whom",
          "opts": [
            "which",
            "whose",
            "where"
          ],
          "ex": "Người, làm tân ngữ → whom (nói thường ngày hay dùng who)."
        },
        {
          "lv": 2,
          "q": "I have a friend ___ mother knows everyone in town.",
          "a": "whose",
          "opts": [
            "who",
            "whom",
            "who's"
          ],
          "ex": "Mẹ của bạn mình → whose; who's = who is."
        },
        {
          "lv": 2,
          "q": "The documents ___ by the boss are still wrong.",
          "a": "signed",
          "opts": [
            "signing",
            "signed who",
            "were signed"
          ],
          "ex": "Rút gọn which were signed → signed."
        },
        {
          "lv": 2,
          "q": "My roommate, ___, never washes the dishes.",
          "a": "a chef",
          "opts": [
            "is a chef",
            "who a chef",
            "that is a chef"
          ],
          "ex": "who is a chef rút gọn thành cụm danh từ a chef."
        },
        {
          "lv": 2,
          "q": "The house ___ I grew up in has been sold.",
          "a": "which",
          "opts": [
            "where",
            "when",
            "whose"
          ],
          "ex": "Đã có in nên dùng which, không dùng where."
        },
        {
          "lv": 2,
          "q": "The only person ___ (understand) this printer quit last month. (dùng who)",
          "a": "who understands/who understood",
          "opts": [],
          "ex": "Người, làm chủ ngữ → who + V chia thì."
        },
        {
          "lv": 3,
          "q": "A: Which one is your brother? — B: The one ___ a red shirt.",
          "a": "wearing",
          "opts": [
            "wears",
            "worn",
            "who wearing"
          ],
          "ex": "who is wearing rút gọn → wearing."
        },
        {
          "lv": 3,
          "q": "A: Who's Lan? — B: She's the girl ___ dog ate my homework. True story.",
          "a": "whose",
          "opts": [
            "who",
            "who's",
            "which"
          ],
          "ex": "Con chó của cô ấy → whose."
        },
        {
          "lv": 3,
          "q": "A: How was the restaurant? — B: The food ___ was good, but the bill ___ made me cry.",
          "a": "we ordered / that came after",
          "opts": [
            "we ordered it / that came after",
            "we ordered / came after",
            "who we ordered / that came after"
          ],
          "ex": "Bỏ được từ quan hệ khi làm tân ngữ, không bỏ được khi làm chủ ngữ; không thêm it."
        },
        {
          "lv": 3,
          "q": "Câu nào đúng? ___",
          "a": "The man who sits there is my teacher.",
          "opts": [
            "The man who he sits there is my teacher.",
            "The man which sits there is my teacher.",
            "The man sits there is my teacher."
          ],
          "ex": "who đã là chủ ngữ, không thêm he; người không dùng which."
        },
        {
          "lv": 3,
          "q": "A: Why are you so happy? — B: My ex, ___ said I would never succeed, just asked me for a job.",
          "a": "who",
          "opts": [
            "that",
            "which",
            "whom"
          ],
          "ex": "Không xác định, chỉ người, làm chủ ngữ → who."
        },
        {
          "lv": 3,
          "q": "“The letter which was sent yesterday hasn't arrived.” = The letter ___ hasn't arrived.",
          "a": "sent yesterday",
          "opts": [
            "sending yesterday",
            "was sent yesterday",
            "which sent yesterday"
          ],
          "ex": "Bị động → bỏ which was, giữ V3."
        },
        {
          "lv": 3,
          "q": "A: Do you like this city? — B: It's the place ___ I work, but not the place ___ I love.",
          "a": "where / which",
          "opts": [
            "which / where",
            "where / where",
            "which / who"
          ],
          "ex": "I work là câu đủ → where; love thiếu tân ngữ → which."
        },
        {
          "lv": 3,
          "q": "Mình chỉ có một người chị. Câu nào đúng? ___",
          "a": "My sister, who lives in Hue, is a teacher.",
          "opts": [
            "My sister who lives in Hue is a teacher.",
            "My sister, that lives in Hue, is a teacher.",
            "My sister, which lives in Hue, is a teacher."
          ],
          "ex": "Chỉ có một chị nên mệnh đề là thông tin thêm → có dấu phẩy, dùng who."
        }
      ],
      "speak": [
        {
          "lv": 1,
          "en": "This is the place where I work.",
          "vi": "Đây là chỗ mình làm việc."
        },
        {
          "lv": 1,
          "en": "The people who live here are very friendly.",
          "vi": "Người dân ở đây rất thân thiện."
        },
        {
          "lv": 1,
          "en": "That's the reason why I called.",
          "vi": "Đó là lý do mình gọi."
        },
        {
          "lv": 1,
          "en": "The food that she cooks is delicious.",
          "vi": "Món cô ấy nấu rất ngon."
        },
        {
          "lv": 1,
          "en": "I have a friend whose father is a pilot.",
          "vi": "Mình có người bạn có bố là phi công."
        },
        {
          "lv": 1,
          "en": "The man sitting there is my boss.",
          "vi": "Người ngồi ở kia là sếp mình."
        },
        {
          "lv": 3,
          "en": "My boss, who never answers emails, wants a quick reply from me.",
          "vi": "Sếp mình, người chẳng bao giờ trả lời email, lại muốn mình trả lời thật nhanh."
        },
        {
          "lv": 3,
          "en": "I'm looking for a job that pays me to stay in bed.",
          "vi": "Mình đang tìm một công việc trả lương cho mình nằm trên giường."
        },
        {
          "lv": 3,
          "en": "The meeting was cancelled, which was the best news of the week.",
          "vi": "Cuộc họp bị hủy, đó là tin vui nhất tuần."
        },
        {
          "lv": 3,
          "en": "The diet I started on Monday was the first thing to end on Tuesday.",
          "vi": "Chế độ ăn kiêng mình bắt đầu hôm thứ Hai là thứ đầu tiên kết thúc vào thứ Ba."
        },
        {
          "lv": 3,
          "en": "I miss the days when my biggest problem was homework.",
          "vi": "Mình nhớ những ngày mà rắc rối lớn nhất chỉ là bài tập về nhà."
        },
        {
          "lv": 3,
          "en": "I'm always the last person to leave the party and the first to regret it.",
          "vi": "Mình luôn là người cuối cùng rời bữa tiệc và là người đầu tiên hối hận."
        }
      ]
    }
  ]
};
