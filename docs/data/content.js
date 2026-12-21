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
    }
  ]
};
