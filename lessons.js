/*
 * 阿拉の日本語 / 课文数据
 * 沪语近音只作发音助记；指定词境和读法，不同代际有差异。
 * shReading 为沪语拼音及参考音值；accent 为日语东京式下降点（0 表示无下降点）。
 * audioFile 指向网站内的真实录音；audioContext 是可选的带助词例句录音。
 */
window.ALA_TEXTBOOK = {
  "coursePlan": [
    {
      "id": "01",
      "title": "五十音图（一）",
      "subtitle": "あ行・か行",
      "available": true
    },
    {
      "id": "02",
      "title": "五十音图（二）",
      "subtitle": "さ行・た行",
      "available": true
    },
    {
      "id": "03",
      "title": "五十音图（三）",
      "subtitle": "な行・は行",
      "available": true
    },
    {
      "id": "04",
      "title": "五十音图（四）",
      "subtitle": "ま行・や行・ら行・わ行・ん",
      "available": true
    },
    {
      "id": "05",
      "title": "清音变浊音",
      "subtitle": "浊音・半浊音",
      "available": true
    },
    {
      "id": "06",
      "title": "小っ和一根横线",
      "subtitle": "促音・长音・拨音的节拍",
      "available": true
    },
    {
      "id": "07",
      "title": "小ゃ、小ゅ、小ょ",
      "subtitle": "拗音",
      "available": false
    }
  ],
  "lessons": {
    "01": {
      "title": "五十音图（一）",
      "subtitle": "あ行・か行",
      "headline": "五个元音，先从上海闲话找感觉。",
      "chartHint": "不强行给き找同音字；お借瓜的韵母。例字取指定沪语读法。",
      "lead": "侬好！第一课先学十个假名。不要看见五十音图就想一口气背下来：先从最熟悉的上海闲话入手，弄懂这十个声音，便可以读几个真正的日语单词了。",
      "rows": [
        {
          "id": "a-row",
          "name": "あ行",
          "latin": "a / i / u / e / o",
          "heading": "先把五个元音念清楚",
          "intro": "五个元音是后面学习的基础。先把嘴巴与舌头的形状练清楚，每个元音都念成日语的一拍。",
          "sounds": [
            {
              "hira": "あ",
              "kata": "ア",
              "romaji": "a",
              "example": "阿",
              "phrase": "借阿的不带入声读法；也可自然发出「啊」的声音",
              "status": "取 a 读法",
              "kind": "close",
              "description": "嘴巴自然张开，发一个清楚的 a。借沪语阿的不带入声尾的读法来记最方便。这里单学日语的一拍，不必故意拖长。",
              "tip": "「阿」还可读短促的 aq；阿姨等词中也有不同读法。可以用感叹的「啊」找嘴巴张开的感觉，不要拿阿姨整词当成日语「あい」。",
              "ipaJa": "[a]",
              "shReading": {
                "term": "阿",
                "spelling": "a",
                "ipa": "a",
                "note": "这里只取没有喉塞尾的读法；另有短促收尾的 aq 等读法。"
              },
              "chartExample": "阿（a 读法）",
              "audioFile": "audio/kana/a.mp3"
            },
            {
              "hira": "い",
              "kata": "イ",
              "romaji": "i",
              "example": "衣",
              "phrase": "衣裳的「衣」",
              "status": "近音",
              "kind": "close",
              "description": "借上海话衣的 i。舌头前面抬起来，嘴巴不必张得很大。日语只发一个稳定的 i，不读成英语 I 的 ai。",
              "tip": "让 i 保持清楚又自然，不要在前面加一个别的元音。",
              "ipaJa": "[i]",
              "shReading": {
                "term": "衣",
                "spelling": "i",
                "ipa": "i",
                "note": ""
              },
              "audioFile": "audio/kana/i.mp3"
            },
            {
              "hira": "う",
              "kata": "ウ",
              "romaji": "u",
              "example": "乌",
              "phrase": "乌龟的「乌」",
              "status": "改 u 口型",
              "kind": "adjust",
              "description": "先按沪语念乌。再把嘴唇往前噘的力气放掉，让唇形比较松、轻轻收拢。日语う不像典型沪语 u 那样圆而突出。",
              "tip": "不是普通话或沪语 u 的完全同音，也不是英语 U（you）。别故意把嘴角拉得很扁。",
              "ipaJa": "[ɯᵝ]",
              "shReading": {
                "term": "乌",
                "spelling": "u",
                "ipa": "u",
                "note": ""
              },
              "audioFile": "audio/kana/u.mp3"
            },
            {
              "hira": "え",
              "kata": "エ",
              "romaji": "e",
              "example": "爱",
              "phrase": "爱惜的「爱」",
              "status": "近音",
              "kind": "close",
              "description": "上海话的爱在市区常是一个 e 类元音，不是普通话 ài 的滑动音。念え时，口比い稍开一点，保持一个元音。",
              "tip": "沪语不同口音的 e/ɛ 有差别，日语え的元音不宜念得太开。",
              "ipaJa": "[e̞]",
              "shReading": {
                "term": "爱",
                "spelling": "e",
                "ipa": "e",
                "note": "实际元音可能稍开。"
              },
              "audioFile": "audio/kana/e.mp3"
            },
            {
              "hira": "お",
              "kata": "オ",
              "romaji": "o",
              "example": "瓜的韵母",
              "phrase": "西瓜读 shi-ko，去掉瓜的 k",
              "status": "只借韵母",
              "kind": "adjust",
              "description": "日语お是嘴唇略圆、口腔比う更打开的 o。可以念西瓜的瓜，留下 ko 的后半段 o，去掉前面的 k。",
              "tip": "沪语「蛙」等字有不同读法，感叹词「哦」也随语气变化，所以不再把它们写作固定的お同音字。",
              "ipaJa": "[o̞]",
              "shReading": {
                "term": "瓜",
                "spelling": "ko",
                "ipa": "ko",
                "note": "这里使用西瓜里的 ko 读法；字表也收 kua。"
              },
              "chartExample": "瓜去 k",
              "audioFile": "audio/kana/o.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "あ",
              "い",
              "う",
              "え",
              "お"
            ],
            "cue": "阿（a） · 衣 · 乌（改口型） · 爱 · 瓜去 k",
            "description": "慢慢念一遍，再稍微快一点。注意是五个独立的声音，每个各一拍。",
            "audioFile": "audio/rows/a-row.mp3"
          }
        },
        {
          "id": "ka-row",
          "name": "か行",
          "latin": "ka / ki / ku / ke / ko",
          "heading": "在元音前面加一个 k",
          "intro": "有了 あ・い・う・え・お，再把舌头后部轻轻碰到上面的软腭，然后放开，就能得到 k 加元音的五个声音。其中「き」最值得上海话学习者留心。",
          "sounds": [
            {
              "hira": "か",
              "kata": "カ",
              "romaji": "ka",
              "example": "价",
              "phrase": "问价钿的「价」（ka 读法）",
              "status": "近音",
              "kind": "close",
              "description": "先念上海话价钿的价（ka）。用舌背短短挡住气，随即放开，接あ的元音，就是日语か的发音线索。",
              "tip": "「加」确实有 ka，也有 cia 一类的读法，不能见到加就当成カ。「价」这里也限定价钿里的读法。",
              "ipaJa": "[ka]",
              "shReading": {
                "term": "价",
                "spelling": "ka",
                "ipa": "ka",
                "note": "取「价钿」里的 ka；另有 cia 读法。"
              },
              "audioFile": "audio/kana/ka.mp3"
            },
            {
              "hira": "き",
              "kata": "キ",
              "romaji": "ki",
              "example": "单独练 ki",
              "phrase": "保留か的舌背起音，接い",
              "status": "单独练",
              "kind": "focus",
              "description": "先做 k 的动作，再接上 i。由于 i 的舌位较靠前，起音也会稍微变软，但依然是塞音 k，不是一个带长摩擦声的塞擦音。",
              "tip": "上海话鸡是 ci（tɕi），更接近下一课的ち；它不是き。不要为了给每一格找汉字而硬把鸡配给き。",
              "ipaJa": "[kʲi]",
              "shReading": null,
              "audioFile": "audio/kana/ki.mp3"
            },
            {
              "hira": "く",
              "kata": "ク",
              "romaji": "ku",
              "example": "哥",
              "phrase": "哥哥的「哥」",
              "status": "改 u 口型",
              "kind": "adjust",
              "description": "沪语哥是 ku；借它的 k 和 u 类元音，再调整嘴唇，用日语う的口型念く。",
              "tip": "借哥哥的近音练日语「くく」时，每个く各占一拍，还要调整 u 的口型。",
              "ipaJa": "[kɯᵝ]",
              "shReading": {
                "term": "哥",
                "spelling": "ku",
                "ipa": "ku",
                "note": ""
              },
              "audioFile": "audio/kana/ku.mp3"
            },
            {
              "hira": "け",
              "kata": "ケ",
              "romaji": "ke",
              "example": "盖",
              "phrase": "盖子的「盖」",
              "status": "近音",
              "kind": "close",
              "description": "借沪语盖的 ke 音。用か的起音加上え的元音，注意不拖出第二个元音。",
              "tip": "市区有人的元音更开，接近 kɛ。这里是助记，日语け要与え的元音一致。",
              "ipaJa": "[ke̞]",
              "shReading": {
                "term": "盖",
                "spelling": "ke",
                "ipa": "ke",
                "note": "有些口音的 e 更接近 ɛ。"
              },
              "audioFile": "audio/kana/ke.mp3"
            },
            {
              "hira": "こ",
              "kata": "コ",
              "romaji": "ko",
              "example": "瓜",
              "phrase": "西瓜的「瓜」（ko 读法）",
              "status": "近音",
              "kind": "close",
              "description": "沪语西瓜中的瓜可读 ko，保留这条熟悉的音，把 k 和上面学过的お连在一起。",
              "tip": "不要按普通话 guā 念，也不要把こ和く混在一起。沪语瓜如果采用有介音的读法，就不能直接照搬。",
              "ipaJa": "[ko̞]",
              "shReading": {
                "term": "瓜",
                "spelling": "ko",
                "ipa": "ko",
                "note": "这里使用西瓜里的 ko 读法；字表也收 kua。"
              },
              "audioFile": "audio/kana/ko.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "か",
              "き",
              "く",
              "け",
              "こ"
            ],
            "cue": "价 · k＋い · 哥（改口型） · 盖 · 瓜",
            "description": "把每个元音前都加上同一个 k。特别留心き：只换元音，不换成鸡的声母。",
            "audioFile": "audio/rows/ka-row.mp3"
          }
        }
      ],
      "shanghai": [
        {
          "word": "阿",
          "kana": "ア",
          "meaning": "词头阿；a 的读法",
          "shReading": {
            "term": "阿",
            "spelling": "a",
            "ipa": "a",
            "note": "这里只取没有喉塞尾的读法；另有短促收尾的 aq 等读法。"
          },
          "note": "另有 aq 入声等读法；原来用阿姨直接对应アイ不妥。"
        },
        {
          "word": "哥哥",
          "kana": "クク",
          "meaning": "哥哥",
          "shReading": {
            "term": "哥哥",
            "spelling": "ku-ku",
            "ipa": "ku ku",
            "note": ""
          },
          "note": "哥哥的两个音以 ku 为线索；念日语く时要调整う的口型。"
        },
        {
          "word": "爱",
          "kana": "エ",
          "meaning": "爱、喜欢",
          "shReading": {
            "term": "爱",
            "spelling": "e",
            "ipa": "e",
            "note": "实际元音可能稍开。"
          },
          "note": "e 类元音，不读普通话 ài。"
        },
        {
          "word": "挂",
          "kana": "コ",
          "meaning": "悬挂（ko 读法）",
          "shReading": {
            "term": "挂",
            "spelling": "ko",
            "ipa": "ko",
            "note": "这里只取 ko 读法。"
          },
          "note": "只取 ko 的读法。"
        },
        {
          "word": "价",
          "kana": "カ",
          "meaning": "价钿的价",
          "shReading": {
            "term": "价",
            "spelling": "ka",
            "ipa": "ka",
            "note": "取「价钿」里的 ka；另有 cia 读法。"
          },
          "note": "取「价钿」里的 ka 来记日语か。"
        },
        {
          "word": "盖",
          "kana": "ケ",
          "meaning": "盖子、盖上",
          "shReading": {
            "term": "盖",
            "spelling": "ke",
            "ipa": "ke",
            "note": "有些口音的 e 更接近 ɛ。"
          },
          "note": "沪语的 e/ɛ 与日语的え不必完全一样。"
        }
      ],
      "japanese": [
        {
          "kana": "あい",
          "kanji": "愛",
          "meaning": "爱",
          "mnemonic": "阿(a)・衣",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/ai.mp3"
        },
        {
          "kana": "いえ",
          "kanji": "家",
          "meaning": "家",
          "mnemonic": "衣・爱",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/ie.mp3"
        },
        {
          "kana": "あお",
          "kanji": "青",
          "meaning": "蓝、青色",
          "mnemonic": "阿(a)・瓜去k",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/ao.mp3"
        },
        {
          "kana": "かお",
          "kanji": "顔",
          "meaning": "脸",
          "mnemonic": "价(ka)・瓜去k",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/kao.mp3"
        },
        {
          "kana": "くき",
          "kanji": "茎",
          "meaning": "（植物的）茎",
          "mnemonic": "哥*・き单独练",
          "accent": [
            2
          ],
          "accentNote": "く的元音有时会念得很轻。",
          "audioFile": "audio/words/kuki.mp3"
        },
        {
          "kana": "こえ",
          "kanji": "声",
          "meaning": "声音",
          "mnemonic": "瓜・爱",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/koe.mp3"
        },
        {
          "kana": "いけ",
          "kanji": "池",
          "meaning": "池塘",
          "mnemonic": "衣・盖",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/ike.mp3"
        },
        {
          "kana": "えき",
          "kanji": "駅",
          "meaning": "车站",
          "mnemonic": "爱・ki（单练）",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/eki.mp3"
        }
      ],
      "quiz": [
        {
          "prompt": "沪语「爱」的元音最适合帮助记哪个日语假名？",
          "options": [
            "あ",
            "え",
            "い",
            "お"
          ],
          "answer": "え",
          "explanation": "上海话爱取 e 类元音，最接近日语え。"
        },
        {
          "prompt": "片假名「ク」与哪个平假名同音？",
          "options": [
            "こ",
            "け",
            "く",
            "か"
          ],
          "answer": "く",
          "explanation": "都是 ku；借沪语哥时，u 要换成日语う的口型。"
        },
        {
          "prompt": "日语き怎样练？",
          "options": [
            "直接念沪语鸡",
            "保留 k 的起音并接 i",
            "把哥拖长"
          ],
          "answer": "保留 k 的起音并接 i",
          "explanation": "沪语鸡的 ci 更近ち。き仍是 k＋i。"
        },
        {
          "prompt": "用沪语「哥哥」帮助练日语くく时，怎样念更合适？",
          "options": [
            "把 u 的嘴唇噘得很圆",
            "借 ku 的近音，调整日语う的口型",
            "把两个く合成一拍"
          ],
          "answer": "借 ku 的近音，调整日语う的口型",
          "explanation": "两个く各占一拍，注意把 u 换成日语う的口型。"
        },
        {
          "prompt": "日语「かお（顔）」是什么意思？",
          "options": [
            "脸",
            "声音",
            "家",
            "车站"
          ],
          "answer": "脸",
          "explanation": "かお是脸，读⓪平板。"
        },
        {
          "prompt": "顔（かお⓪）和家（いえ②）后接が时，哪里不同？",
          "options": [
            "顔が的が保持较高，家が的が下降",
            "两者的が都下降",
            "两者都把首拍念高"
          ],
          "answer": "顔が的が保持较高，家が的が下降",
          "explanation": "⓪表示没有词的下降点；②表示第二拍之后下降。"
        }
      ],
      "introTitle": "侬先晓得三件事",
      "introNotes": [
        {
          "title": "一、平假名和片假名",
          "body": "あ和ア是一对字形，读同一个日语音。我们会用片假名给熟悉的沪语做近音提示，却不会把它当作完整的沪语拼音。"
        },
        {
          "title": "二、一个基本假名，一拍",
          "body": "先把每个音读清楚，别急着把几个音黏在一起。拍子是时间单位，不是普通话的几声。"
        },
        {
          "title": "三、沪语只作近音提示",
          "body": "我们借上海话来找到熟悉的嘴巴动作，遇到不同的声音就单独练。日语词的高低音请看词汇表里的示意图。",
          "wide": true
        }
      ],
      "readingExtras": [
        {
          "kana": "くく",
          "kanji": "九九",
          "meaning": "九九乘法表",
          "mnemonic": "哥*・哥*",
          "accent": [
            1,
            2
          ],
          "accentNote": "辞书收两种调型。",
          "reason": "录音待补"
        }
      ]
    },
    "02": {
      "title": "五十音图（二）",
      "subtitle": "さ行・た行",
      "headline": "啥、西、苏、三、沙。",
      "lead": "上一课认得了あ行、か行。今天再收下十个假名，已经能念「寿司」「雨伞」「地下铁」了。有几个声音，上海人平常就讲得出来；另有几格，要稍微调整一下嘴巴和舌头。",
      "introTitle": "侬先留意三件事",
      "introNotes": [
        {
          "title": "一、先从さ行找熟悉的声音",
          "body": "先念沪语啥和西，找 s 与舌面擦音的区别。之后只借相似的起音和元音来学日语。"
        },
        {
          "title": "二、不要把每一格都念成同一个声母",
          "body": "た行虽然写在一行里，ち是 chi，つ是 tsu，不能硬念成 ti、tu；さ行的し也是 shi。把它们当作值得单独记住的三个假名。"
        },
        {
          "title": "三、上海话的入声留到促音课",
          "body": "七、吃等沪语入声字有短收尾，而且起音也可能不同。日语的促音不是沪语入声本身；今天先用鸡练ち，第六课再讲小っ。",
          "wide": true
        }
      ],
      "chartHint": "し、ち、つ的辅音特别留心；沙、带取指定字音，す不能用「四、水、书、手」统一代替。",
      "rows": [
        {
          "id": "sa-row",
          "name": "さ行",
          "latin": "sa / shi / su / se / so",
          "heading": "像讲「啥」一样开始",
          "intro": "先练 s 接元音。在し的位置，舌面更靠近上腭；这里借不分尖团口音的「西」。",
          "sounds": [
            {
              "hira": "さ",
              "kata": "サ",
              "romaji": "sa",
              "example": "啥",
              "phrase": "问做啥的「啥」",
              "kind": "close",
              "status": "近音",
              "description": "上海话啥的声母是 s，后面接 a，和日语さ很接近。舌头前面轻轻出气，别卷舌。",
              "tip": "不要念成普通话卷舌的 sh，也不要把声音拖长。",
              "ipaJa": "[sa]",
              "shReading": {
                "term": "啥",
                "spelling": "sa",
                "ipa": "sa",
                "note": ""
              },
              "audioFile": "audio/kana/sa.mp3"
            },
            {
              "hira": "し",
              "kata": "シ",
              "romaji": "shi",
              "example": "西",
              "phrase": "西瓜的「西」",
              "kind": "close",
              "status": "近音",
              "description": "常见不分尖团的市区口音里，西从舌面发出的声音很接近日语し。舌面靠近上腭，气从窄缝里出来，再接 i。",
              "tip": "不要读成卷舌的普通话 shi。若侬自己的沪语西偏 si，需把舌面再抬近上腭，听日语し来校正。",
              "ipaJa": "[ɕi]",
              "shReading": {
                "term": "西",
                "spelling": "shi",
                "ipa": "ɕi",
                "note": "取不分尖团的常见市区读法；部分口音另有差异。"
              },
              "audioFile": "audio/kana/shi.mp3"
            },
            {
              "hira": "す",
              "kata": "ス",
              "romaji": "su",
              "example": "苏",
              "phrase": "苏州的「苏」",
              "kind": "adjust",
              "status": "改 u 口型",
              "description": "从沪语苏的 su 找声音，接着把 u 换成日语う比较松的唇形。舌尖附近发 s，后接一个很短的う。",
              "tip": "沪语水、四、书一类常有舌尖元音，例如水读 sy；手的韵母是 eu 一类。它们不能全部当作日语す，更不是统一的スー。",
              "ipaJa": "[sɯᵝ]",
              "shReading": {
                "term": "苏",
                "spelling": "su",
                "ipa": "su",
                "note": ""
              },
              "audioFile": "audio/kana/su.mp3"
            },
            {
              "hira": "せ",
              "kata": "セ",
              "romaji": "se",
              "example": "三",
              "phrase": "数到第三个的「三」",
              "kind": "adjust",
              "status": "需调整",
              "description": "沪语三是 se 一类的声音，有的人的元音更接近 ɛ。先念三，再把元音调整到第一课的え。",
              "tip": "如果侬自己的三比较接近 sɛ，练日语时把元音调整到え，不必纠正家里的上海话。",
              "ipaJa": "[se̞]",
              "shReading": {
                "term": "三",
                "spelling": "se",
                "ipa": "se",
                "note": "部分口音元音更开，接近 ɛ。"
              },
              "audioFile": "audio/kana/se.mp3"
            },
            {
              "hira": "そ",
              "kata": "ソ",
              "romaji": "so",
              "example": "沙",
              "phrase": "沙子、沙发中的 so 读法",
              "kind": "close",
              "status": "近音",
              "description": "只取沪语沙的 so 读法。用さ的 s 接上お，嘴唇略圆，口比す稍开。",
              "tip": "沙另有 sa 读法；不能只看汉字猜声音。若侬的口音读 sa，就练 s＋お，不必改上海话。",
              "ipaJa": "[so̞]",
              "shReading": {
                "term": "沙",
                "spelling": "so",
                "ipa": "so",
                "note": "限定「沙子」「沙发」的 so 读法；另有 sa。"
              },
              "chartExample": "沙（so）",
              "audioFile": "audio/kana/so.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "さ",
              "し",
              "す",
              "せ",
              "そ"
            ],
            "cue": "啥 · 西 · 苏（改 u） · 三（调 e） · 沙（so）",
            "description": "先照沪语例字找声音，然后再念日语。特别比较「す」和「そ」的口型。",
            "audioFile": "audio/rows/sa-row.mp3"
          }
        },
        {
          "id": "ta-row",
          "name": "た行",
          "latin": "ta / chi / tsu / te / to",
          "heading": "「鸡」原来是ち的好帮手",
          "intro": "这一行有点特别：た、て、と的开头接近 t；ち和つ的发音则发生了变化。对熟悉上海话的人来说，「鸡」和「做」都是特别好用的发音线索。",
          "sounds": [
            {
              "hira": "た",
              "kata": "タ",
              "romaji": "ta",
              "example": "带",
              "phrase": "海带的「带」（ta 读法）",
              "kind": "close",
              "status": "近音",
              "description": "上海话带有 ta 的读法，例如海带。舌尖轻碰上牙后面，放开接 a。",
              "tip": "带还有 te 的读法，因此这里限定 ta。别加上普通话 dài 的尾音。",
              "ipaJa": "[ta]",
              "shReading": {
                "term": "带",
                "spelling": "ta",
                "ipa": "ta",
                "note": "选「海带」里有资料支持的 ta 读法；字表另有 te。"
              },
              "chartExample": "带（ta）",
              "audioFile": "audio/kana/ta.mp3"
            },
            {
              "hira": "ち",
              "kata": "チ",
              "romaji": "chi",
              "example": "鸡",
              "phrase": "鸡的 ci 读法",
              "kind": "close",
              "status": "近音",
              "description": "上海话鸡的起音由短暂阻塞和摩擦组成，与日语ち相近。和き比较，き是 k，ち的前面多了一点擦音。",
              "tip": "七、吃还有送气、入声收尾等差别，不能照搬为普通的ち，也不把它们直接当成小っ。",
              "ipaJa": "[tɕi]",
              "shReading": {
                "term": "鸡",
                "spelling": "ci",
                "ipa": "tɕi",
                "note": ""
              },
              "audioFile": "audio/kana/chi.mp3"
            },
            {
              "hira": "つ",
              "kata": "ツ",
              "romaji": "tsu",
              "example": "做",
              "phrase": "做啥的「做」",
              "kind": "adjust",
              "status": "改 u 口型",
              "description": "先念沪语做的 tsu；舌尖挡住气再放开，很快带出 s 的声音，最后改用日语う的口型。两个辅音动作连在一起，只算一拍。",
              "tip": "つ不是两个音节 t-su，也不是普通话 tu。两个辅音动作要在一拍里连起来。",
              "ipaJa": "[tsɯᵝ]",
              "shReading": {
                "term": "做",
                "spelling": "tsu",
                "ipa": "tsu",
                "note": ""
              },
              "audioFile": "audio/kana/tsu.mp3"
            },
            {
              "hira": "て",
              "kata": "テ",
              "romaji": "te",
              "example": "对",
              "phrase": "说「对」时的 te",
              "kind": "close",
              "status": "近音",
              "description": "借沪语对的 te。舌尖轻碰上牙后方，再接え。发到稳定的 e 就好。",
              "tip": "不要按普通话 duì 念，后面的元音直接接え即可。",
              "ipaJa": "[te̞]",
              "shReading": {
                "term": "对",
                "spelling": "te",
                "ipa": "te",
                "note": ""
              },
              "audioFile": "audio/kana/te.mp3"
            },
            {
              "hira": "と",
              "kata": "ト",
              "romaji": "to",
              "example": "到",
              "phrase": "到地方的「到」只借近音",
              "kind": "adjust",
              "status": "元音要调整",
              "description": "沪语到的 tau 实际是 [tɔ] 一类，并不是日语 to 的完全同音。可以先念到，再把元音稍微收小，换成第一课的お。",
              "tip": "记住是 t＋お，不是 t＋う。「多」在常见沪语里反倒是 tu 一类，不可拿来直接配と。",
              "ipaJa": "[to̞]",
              "shReading": {
                "term": "到",
                "spelling": "tau",
                "ipa": "tɔ",
                "note": "韵母 ɔ 比日语 お 更开；不是完全同音。"
              },
              "audioFile": "audio/kana/to.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "た",
              "ち",
              "つ",
              "て",
              "と"
            ],
            "cue": "带（ta） · 鸡 · 做（改 u） · 对 · 到（调 o）",
            "description": "念一遍，再单独比较 き・ち 和 す・つ。动作不同，不能只看罗马字去猜。",
            "audioFile": "audio/rows/ta-row.mp3"
          }
        }
      ],
      "shanghai": [
        {
          "word": "西瓜",
          "kana": "シコ",
          "meaning": "西瓜",
          "shReading": {
            "term": "西瓜",
            "spelling": "shi-ko",
            "ipa": "ɕi ko",
            "note": ""
          },
          "note": "西接近シ、瓜接近コ，试着把两格连起来记。"
        },
        {
          "word": "做啥",
          "kana": "ツサ",
          "meaning": "做什么；为什么",
          "shReading": {
            "term": "做啥",
            "spelling": "tsu-sa",
            "ipa": "tsu sa",
            "note": ""
          },
          "note": "按沪语念 tsu sa；学日语ツ时要改用う的口型。"
        },
        {
          "word": "三",
          "kana": "セ",
          "meaning": "数字三",
          "shReading": {
            "term": "三",
            "spelling": "se",
            "ipa": "se",
            "note": "部分口音元音更开，接近 ɛ。"
          },
          "note": "比日语せ稍开也是正常沪语口音。"
        },
        {
          "word": "啥",
          "kana": "サ",
          "meaning": "什么",
          "shReading": {
            "term": "啥",
            "spelling": "sa",
            "ipa": "sa",
            "note": ""
          },
          "note": "借 sa 这个声音来记さ，不要卷舌。"
        },
        {
          "word": "鸡",
          "kana": "チ",
          "meaning": "鸡",
          "shReading": {
            "term": "鸡",
            "spelling": "ci",
            "ipa": "tɕi",
            "note": ""
          },
          "note": "沪语 ci 是较好的ち近音；不是き。"
        },
        {
          "word": "带",
          "kana": "タ",
          "meaning": "海带的带（ta）",
          "shReading": {
            "term": "带",
            "spelling": "ta",
            "ipa": "ta",
            "note": "选「海带」里有资料支持的 ta 读法；字表另有 te。"
          },
          "note": "有 ta / te 两种字音，本卡按海带取 ta。"
        },
        {
          "word": "对",
          "kana": "テ",
          "meaning": "正确、对的",
          "shReading": {
            "term": "对",
            "spelling": "te",
            "ipa": "te",
            "note": ""
          },
          "note": "没有普通话 duì 的复合韵母。"
        },
        {
          "word": "沙",
          "kana": "ソ",
          "meaning": "沙子、沙发的沙（so）",
          "shReading": {
            "term": "沙",
            "spelling": "so",
            "ipa": "so",
            "note": "限定「沙子」「沙发」的 so 读法；另有 sa。"
          },
          "note": "另有 sa 读法，取词境中 so 的那种。"
        }
      ],
      "japanese": [
        {
          "kana": "かさ",
          "kanji": "傘",
          "meaning": "雨伞",
          "mnemonic": "价(ka)・啥",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/kasa.mp3"
        },
        {
          "kana": "すし",
          "kanji": "寿司",
          "meaning": "寿司",
          "mnemonic": "苏*・西",
          "accent": [
            2,
            1
          ],
          "accentNote": "常用②，日本国际交流基金教材标②；亦有①。",
          "audioFile": "audio/words/sushi.mp3"
        },
        {
          "kana": "さけ",
          "kanji": "酒",
          "meaning": "酒",
          "mnemonic": "啥・盖",
          "accent": [
            0
          ],
          "accentNote": "平板型。录音摘自真人例句，所读是酒，不是鲑鱼「鮭」。",
          "audioFile": "audio/words/sake.mp3"
        },
        {
          "kana": "した",
          "kanji": "下",
          "meaning": "下面",
          "mnemonic": "西・带(ta)",
          "accent": [
            0
          ],
          "accentNote": "这里为独立的「下面」；有修饰成分时也会用②。",
          "audioFile": "audio/lesson02/shita.mp3"
        },
        {
          "kana": "そと",
          "kanji": "外",
          "meaning": "外面",
          "mnemonic": "沙(so)・到（调o）",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/soto.mp3"
        },
        {
          "kana": "たこ",
          "kanji": "蛸",
          "meaning": "章鱼",
          "mnemonic": "带(ta)・瓜",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/tako.mp3"
        },
        {
          "kana": "くつ",
          "kanji": "靴",
          "meaning": "鞋子",
          "mnemonic": "哥*・做*",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/kutsu.mp3"
        },
        {
          "kana": "つくえ",
          "kanji": "机",
          "meaning": "桌子",
          "mnemonic": "做*・哥*・爱",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/tsukue.mp3"
        },
        {
          "kana": "あした",
          "kanji": "明日",
          "meaning": "明天",
          "mnemonic": "阿(a)・西・带(ta)",
          "accent": [
            3,
            0
          ],
          "accentNote": "名词③；作时间副词常⓪。单独念词时两型都是低—高—高，接助词后才能区别下降点。",
          "accentLabels": [
            "名词",
            "时间副词"
          ],
          "audioFile": "audio/lesson02/ashita.mp3"
        },
        {
          "kana": "ちかてつ",
          "kanji": "地下鉄",
          "meaning": "地铁",
          "mnemonic": "鸡・价(ka)・对・做*",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/chikatetsu.mp3"
        },
        {
          "kana": "せかい",
          "kanji": "世界",
          "meaning": "世界",
          "mnemonic": "三・价(ka)・衣",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/sekai.mp3"
        }
      ],
      "quiz": [
        {
          "prompt": "沪语「啥」的起音和元音最接近哪个假名？",
          "options": [
            "さ",
            "し",
            "た",
            "そ"
          ],
          "answer": "さ",
          "explanation": "啥读 sa，可以借相近的声母和元音来记さ。"
        },
        {
          "prompt": "下面哪个更接近沪语鸡？",
          "options": [
            "き",
            "ち",
            "く",
            "つ"
          ],
          "answer": "ち",
          "explanation": "鸡为 ci；き用 k 起音。"
        },
        {
          "prompt": "哪一个沪语例字更适合记日语す？",
          "options": [
            "四",
            "苏",
            "手",
            "水"
          ],
          "answer": "苏",
          "explanation": "沪语苏有 su；其他几个不是同一韵母。日语还需改 u 口型。"
        },
        {
          "prompt": "日语つ应该怎样练？",
          "options": [
            "两个音节 t-su",
            "借沪语做的起音，连着念并调整 u",
            "用普通话土",
            "和ち完全一样"
          ],
          "answer": "借沪语做的起音，连着念并调整 u",
          "explanation": "つ是一拍的 ts＋日语う。"
        },
        {
          "prompt": "沪语「西瓜」的片假名近音提示是什么？",
          "options": [
            "シク",
            "シコ",
            "セコ"
          ],
          "answer": "シコ",
          "explanation": "西接近シ，西瓜里的瓜是 ko 读法，接近コ。"
        },
        {
          "prompt": "日语「つくえ（机）」是什么意思？",
          "options": [
            "桌子",
            "地铁",
            "雨伞",
            "章鱼"
          ],
          "answer": "桌子",
          "explanation": "意思是桌子，⓪型。つ的母音有时很轻，拍子仍在。"
        }
      ]
    },
    "03": {
      "title": "五十音图（三）",
      "subtitle": "な行・は行",
      "headline": "奶、年、糯、内、挪。",
      "lead": "这一课再学十个假名。那几个带鼻音的な行，上海人会特别有亲切感；到了は行，「ひ」和「ふ」却有一点特别。侬只要跟着自己的嘴巴练两遍，就能读出猫、狗、花、船。",
      "introTitle": "侬先留意三件事",
      "introNotes": [
        {
          "title": "一、な行是带鼻音的起音",
          "body": "沪语奶、年可以帮我们找到鼻音起头的感觉。这里鼻音在音节前，不是第四课的独立拨音ん。"
        },
        {
          "title": "二、は行不都是一个h",
          "body": "は、へ、ほ用比较轻的呼气声；ひ靠舌面，ふ用双唇。别用普通话或沪语的某个汉字硬套所有五格。"
        },
        {
          "title": "三、先记本音，助词留到句子里",
          "body": "日语は、へ单独读 ha、he；把它们当语法助词用时，分别读 wa、e。今天只学本来的发音，等学句子时再专门讲。",
          "wide": true
        }
      ],
      "chartHint": "留意ひ、ふ的不同动作；挪、花分别限定 no、ho 的读法。",
      "rows": [
        {
          "id": "na-row",
          "name": "な行",
          "latin": "na / ni / nu / ne / no",
          "heading": "想想侬平时讲的「奶」",
          "intro": "这一组先用舌头把口腔前部轻轻封住，让气走鼻子，然后打开接元音。念に时，舌面位置会自然往上靠一点；上海话「年」正好提供了很好的线索。",
          "sounds": [
            {
              "hira": "な",
              "kata": "ナ",
              "romaji": "na",
              "example": "奶",
              "phrase": "牛奶的「奶」（na 读法）",
              "kind": "close",
              "status": "近音",
              "description": "这一个沪语读法很像 na。舌尖碰上牙后方让鼻音出来，然后打开接 a。不要拉出普通话 nǎi 的 i。",
              "tip": "这里只借牛奶的奶的起音和元音；舌尖一离开牙龈，就接上清楚的 a。",
              "ipaJa": "[na]",
              "shReading": {
                "term": "奶",
                "spelling": "na",
                "ipa": "na",
                "note": "取牛奶的奶；并不取其他文白读法。"
              },
              "audioFile": "audio/kana/na.mp3"
            },
            {
              "hira": "に",
              "kata": "ニ",
              "romaji": "ni",
              "example": "年",
              "phrase": "过年的「年」",
              "kind": "close",
              "status": "近音",
              "description": "上海话年读 gni（舌面抬起的鼻音加 i），与日语に相当接近。舌前部靠上腭，鼻音起头后马上接 i。",
              "tip": "沪语数字二也有 gni 读法，但并非所有词境都一样。に不是「人」那种带鼻尾的整个音节。",
              "ipaJa": "[ɲi]",
              "shReading": {
                "term": "年",
                "spelling": "gni",
                "ipa": "n̠ʲi",
                "note": ""
              },
              "audioFile": "audio/kana/ni.mp3"
            },
            {
              "hira": "ぬ",
              "kata": "ヌ",
              "romaji": "nu",
              "example": "糯",
              "phrase": "糯米的「糯」",
              "kind": "adjust",
              "status": "改 u 口型",
              "description": "糯米的糯读 nu；借到起音以后，把 u 换成日语う的口型。鼻音在开头，然后是元音。",
              "tip": "日语ぬ不用滑到 o，也不需要拖成两拍。嘴唇按う的口型轻轻收拢。",
              "ipaJa": "[nɯᵝ]",
              "shReading": {
                "term": "糯",
                "spelling": "nu",
                "ipa": "nu",
                "note": "取「糯米」里的 nu 读法。"
              },
              "audioFile": "audio/kana/nu.mp3"
            },
            {
              "hira": "ね",
              "kata": "ネ",
              "romaji": "ne",
              "example": "内",
              "phrase": "内里的「内」",
              "kind": "close",
              "status": "近音",
              "description": "上海话内的 ne 是一个实用的记音线索。把な的 a 换成え的元音，n 的动作不变。",
              "tip": "不要添上普通话 nèi 的滑音。若自己读的 e 较开，再按日语示范调整。",
              "ipaJa": "[ne̞]",
              "shReading": {
                "term": "内",
                "spelling": "ne",
                "ipa": "ne",
                "note": ""
              },
              "audioFile": "audio/kana/ne.mp3"
            },
            {
              "hira": "の",
              "kata": "ノ",
              "romaji": "no",
              "example": "挪",
              "phrase": "限定 no 读法，另有 na",
              "kind": "adjust",
              "status": "限定读法",
              "description": "有的上海话说话人把挪念作 no，有的念 na。只借前一种；否则直接用 n＋お练日语の。",
              "tip": "「侬」有鼻音韵尾，不等于の。不能为了记假名就把整个侬或挪的一种读法当作唯一正确的沪语。",
              "ipaJa": "[no̞]",
              "shReading": {
                "term": "挪",
                "spelling": "no",
                "ipa": "no",
                "note": "另一读法为 na。"
              },
              "chartExample": "挪（no）",
              "audioFile": "audio/kana/no.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "な",
              "に",
              "ぬ",
              "ね",
              "の"
            ],
            "cue": "奶 · 年 · 糯（改 u） · 内 · 挪（no 读法）",
            "description": "让鼻音只在开头出现，然后接元音；暂时不念带鼻尾的整个侬。",
            "audioFile": "audio/rows/na-row.mp3"
          }
        },
        {
          "id": "ha-row",
          "name": "は行",
          "latin": "ha / hi / fu / he / ho",
          "heading": "有时用舌头，有时用嘴唇",
          "intro": "这行的 h 不是在五个元音前完全一样的辅音。除了ひ、ふ，其他几格也要顾及沪语和日语声母位置的差别。",
          "sounds": [
            {
              "hira": "は",
              "kata": "ハ",
              "romaji": "ha",
              "example": "蟹",
              "phrase": "大闸蟹的「蟹」",
              "kind": "adjust",
              "status": "需调整",
              "description": "借沪语蟹的 ha 类音。日语は在这个地方像轻呼一口气再接 a，不要刻意发很强的喉间或软腭摩擦声。",
              "tip": "上海话的 a 可能更靠后，h 的摩擦位置也有差异。は作为主题助词时才读 wa。",
              "ipaJa": "[ha]",
              "shReading": {
                "term": "蟹",
                "spelling": "ha",
                "ipa": "ha",
                "note": ""
              },
              "audioFile": "audio/kana/ha.mp3"
            },
            {
              "hira": "ひ",
              "kata": "ヒ",
              "romaji": "hi",
              "example": "单独练 hi",
              "phrase": "舌面中前部靠近硬腭，轻轻擦气",
              "kind": "focus",
              "status": "单独练",
              "description": "先准备念い，再在舌面与硬腭之间轻轻呼气，形成清擦音。声音不像し那样集中而尖，也不必使劲擦。",
              "tip": "沪语盐读 yi（带浊气声），西是 ɕi，二者都不是 [ç]＋i。不要硬给日语ひ找上海话同音字。",
              "ipaJa": "[çi]",
              "shReading": null,
              "audioFile": "audio/kana/hi.mp3"
            },
            {
              "hira": "ふ",
              "kata": "フ",
              "romaji": "fu",
              "example": "付",
              "phrase": "付钞票的「付」只借近音",
              "kind": "adjust",
              "status": "双唇擦音",
              "description": "借沪语付的声音找方向。常见市区 f 是唇齿摩擦，日语ふ却像轻轻吹蜡烛：上下唇留个窄缝，再接日语う。",
              "tip": "上牙不要抵住下唇。部分老派沪语自己就有双唇擦音，但学日语仍要确认う的口型。",
              "ipaJa": "[ɸɯᵝ]",
              "shReading": {
                "term": "付",
                "spelling": "fu",
                "ipa": "fu",
                "note": ""
              },
              "audioFile": "audio/kana/fu.mp3"
            },
            {
              "hira": "へ",
              "kata": "ヘ",
              "romaji": "he",
              "example": "海",
              "phrase": "上海的「海」",
              "kind": "adjust",
              "status": "需调整",
              "description": "海在市区话是 he 一类的读音。用轻轻呼气的 h 加上え，元音若偏开便收一点。",
              "tip": "不读普通话 hǎi。へ作方向助词时写へ、读え。",
              "ipaJa": "[he̞]",
              "shReading": {
                "term": "海",
                "spelling": "he",
                "ipa": "he",
                "note": ""
              },
              "audioFile": "audio/kana/he.mp3"
            },
            {
              "hira": "ほ",
              "kata": "ホ",
              "romaji": "ho",
              "example": "花",
              "phrase": "取 ho 的读法，不取 hua",
              "kind": "adjust",
              "status": "限定读法",
              "description": "花有 ho 和 hua 一类读法，这里用 ho 来借音。日语ほ是轻轻的 h 接お；沪语某些口音的起音位置会更靠后。",
              "tip": "「好」的 hau 是 hɔ，元音更开，不能说好、花、ほ三个完全一样。",
              "ipaJa": "[ho̞]",
              "shReading": {
                "term": "花",
                "spelling": "ho",
                "ipa": "ho",
                "note": "另有 hua 读法。"
              },
              "chartExample": "花（ho）",
              "audioFile": "audio/kana/ho.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "は",
              "ひ",
              "ふ",
              "へ",
              "ほ"
            ],
            "cue": "蟹（近音） · hi · 付（双唇） · 海 · 花（ho）",
            "description": "轻轻呼气。注意ひ是舌面的细气声，ふ是双唇吹气，两者都不是只换元音那么简单。",
            "audioFile": "audio/rows/ha-row.mp3"
          }
        }
      ],
      "shanghai": [
        {
          "word": "海带",
          "kana": "ヘタ",
          "meaning": "海带",
          "shReading": {
            "term": "海带",
            "spelling": "he-ta",
            "ipa": "he ta",
            "note": ""
          },
          "note": "海带里取 he、ta 两个近音；带还有其他读法。"
        },
        {
          "word": "年",
          "kana": "ニ",
          "meaning": "年、年份",
          "shReading": {
            "term": "年",
            "spelling": "gni",
            "ipa": "n̠ʲi",
            "note": ""
          },
          "note": "gni 表示舌面鼻音，不是两个分开的 g 和 n。"
        },
        {
          "word": "年糕",
          "kana": "ニコ",
          "meaning": "年糕",
          "shReading": {
            "term": "年糕",
            "spelling": "gni-kau",
            "ipa": "n̠ʲi kɔ",
            "note": ""
          },
          "note": "糕实际是 kɔ，比日语コ更开；片假名这里只近似。"
        },
        {
          "word": "奶",
          "kana": "ナ",
          "meaning": "奶、牛奶的奶",
          "shReading": {
            "term": "奶",
            "spelling": "na",
            "ipa": "na",
            "note": "取牛奶的奶；并不取其他文白读法。"
          },
          "note": "不读普通话 nǎi。"
        },
        {
          "word": "糯",
          "kana": "ヌ",
          "meaning": "糯米的糯",
          "shReading": {
            "term": "糯",
            "spelling": "nu",
            "ipa": "nu",
            "note": "取「糯米」里的 nu 读法。"
          },
          "note": "糯米的糯是 nu；念日语ヌ时记得调整う的口型。"
        },
        {
          "word": "蟹",
          "kana": "ハ",
          "meaning": "螃蟹",
          "shReading": {
            "term": "蟹",
            "spelling": "ha",
            "ipa": "ha",
            "note": ""
          },
          "note": "只借音，换为日语轻呼气的 h。"
        },
        {
          "word": "花",
          "kana": "ホ",
          "meaning": "花（ho 读法）",
          "shReading": {
            "term": "花",
            "spelling": "ho",
            "ipa": "ho",
            "note": "另有 hua 读法。"
          },
          "note": "另有 hua；不能把所有花字读法都归为ホ。"
        },
        {
          "word": "好",
          "kana": "ホ",
          "meaning": "好、不错",
          "shReading": {
            "term": "好",
            "spelling": "hau",
            "ipa": "hɔ",
            "note": "只借相近的元音；不能直接当作日语 ほ。"
          },
          "note": "这是 hɔ 的粗略近音，和日语ほ的元音不同。"
        }
      ],
      "japanese": [
        {
          "kana": "はな",
          "kanji": "花",
          "meaning": "花",
          "mnemonic": "蟹（轻h）・奶",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/hana-flower.mp3",
          "audioContext": {
            "audioFile": "audio/context/hana-flower.mp3",
            "text": "花が高いです",
            "kana": "はながたかいです"
          }
        },
        {
          "kana": "ねこ",
          "kanji": "猫",
          "meaning": "猫",
          "mnemonic": "内・瓜",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/neko.mp3"
        },
        {
          "kana": "いぬ",
          "kanji": "犬",
          "meaning": "狗",
          "mnemonic": "衣・糯*",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/inu.mp3"
        },
        {
          "kana": "ほし",
          "kanji": "星",
          "meaning": "星星",
          "mnemonic": "花(ho)・西",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/hoshi.mp3"
        },
        {
          "kana": "ふね",
          "kanji": "船",
          "meaning": "船",
          "mnemonic": "付（双唇）・内",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/fune.mp3"
        },
        {
          "kana": "ふく",
          "kanji": "服",
          "meaning": "衣服",
          "mnemonic": "付（双唇）・哥*",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/fuku.mp3"
        },
        {
          "kana": "なつ",
          "kanji": "夏",
          "meaning": "夏天",
          "mnemonic": "奶・做*",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/natsu.mp3"
        },
        {
          "kana": "はし",
          "kanji": "箸",
          "meaning": "筷子",
          "mnemonic": "蟹（轻h）・西",
          "accent": [
            1
          ],
          "accentNote": "注意是筷子的头高型。录音摘自实际例句，另可听带助词的完整例句。",
          "audioFile": "audio/words/hashi-chopsticks.mp3",
          "audioContext": {
            "audioFile": "audio/context/hashi-chopsticks.mp3",
            "text": "箸が長いです",
            "kana": "はしがながいです"
          }
        },
        {
          "kana": "ひと",
          "kanji": "人",
          "meaning": "人",
          "mnemonic": "hi（单练）・到（调o）",
          "accent": [
            0
          ],
          "accentNote": "这里指单独的「人」；前面有修饰语时亦可②。",
          "audioFile": "audio/words/hito.mp3"
        },
        {
          "kana": "にし",
          "kanji": "西",
          "meaning": "西方",
          "mnemonic": "年・西",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/nishi.mp3"
        },
        {
          "kana": "はな",
          "kanji": "鼻",
          "meaning": "鼻子",
          "accent": [
            0
          ],
          "accentNote": "",
          "mnemonic": "蟹（轻h）・奶",
          "audioFile": "audio/words/hana-nose.mp3",
          "audioContext": {
            "audioFile": "audio/context/hana-nose.mp3",
            "text": "鼻が高いです",
            "kana": "はながたかいです"
          }
        },
        {
          "kana": "はし",
          "kanji": "橋",
          "meaning": "桥",
          "accent": [
            2
          ],
          "accentNote": "",
          "mnemonic": "蟹（轻h）・西",
          "audioFile": "audio/words/hashi-bridge.mp3",
          "audioContext": {
            "audioFile": "audio/context/hashi-bridge.mp3",
            "text": "橋が長いです",
            "kana": "はしがながいです"
          }
        },
        {
          "kana": "はし",
          "kanji": "端",
          "meaning": "端、边缘",
          "accent": [
            0
          ],
          "accentNote": "",
          "mnemonic": "蟹（轻h）・西",
          "audioFile": "audio/words/hashi-edge.mp3",
          "audioContext": {
            "audioFile": "audio/context/hashi-edge.mp3",
            "text": "端を持っています",
            "kana": "はしをもっています"
          }
        }
      ],
      "quiz": [
        {
          "prompt": "沪语「年」的 gni 最接近哪个假名？",
          "options": [
            "な",
            "ね",
            "に",
            "の"
          ],
          "answer": "に",
          "explanation": "借舌面鼻音起头，再接 i。"
        },
        {
          "prompt": "沪语「糯米」中的糯可以帮助记哪个假名？",
          "options": [
            "ぬ",
            "ね",
            "な",
            "に"
          ],
          "answer": "ぬ",
          "explanation": "沪语糯读 nu，日语还要调整う。"
        },
        {
          "prompt": "日语ひ应怎样发？",
          "options": [
            "直接念沪语西",
            "直接念沪语盐",
            "舌面靠近硬腭，轻轻擦气接 i",
            "把ふ拖长"
          ],
          "answer": "舌面靠近硬腭，轻轻擦气接 i",
          "explanation": "这是 [çi]，不是盐的浊气声或西的 [ɕi]。"
        },
        {
          "prompt": "日语ふ的气流从哪里挤出来？",
          "options": [
            "上下嘴唇之间",
            "上牙与下唇之间",
            "牙齿紧咬",
            "只从鼻子里"
          ],
          "answer": "上下嘴唇之间",
          "explanation": "日语是双唇擦音。"
        },
        {
          "prompt": "沪语「海」最适合记哪个假名？",
          "options": [
            "は",
            "ひ",
            "へ",
            "ほ"
          ],
          "answer": "へ",
          "explanation": "海的 he 类音是线索。元音要按日语え来调整。"
        },
        {
          "prompt": "以下哪个表示猫？",
          "options": [
            "いぬ",
            "ねこ",
            "ふね",
            "はな"
          ],
          "answer": "ねこ",
          "explanation": "ねこ（猫）读①头高。"
        },
        {
          "prompt": "同样写作はし，哪个是先高后低？",
          "options": [
            "橋（桥）",
            "箸（筷子）",
            "端（边缘）"
          ],
          "answer": "箸（筷子）",
          "explanation": "箸①、橋②、端⓪。后接が时，橋和端也能分出来。"
        }
      ]
    },
    "04": {
      "title": "五十音图（四）",
      "subtitle": "ま行・や行・ら行・わ行・ん",
      "headline": "买、米、马路，还有会变的拨音ん。",
      "lead": "走到这里，基本假名就快学齐了。这课稍长，可以分两次：先学ま、や行，再学ら、わ行和特殊的一拍ん。把它们放进词中练，顺便留意高低音。",
      "introTitle": "这课分几小段来学",
      "introNotes": [
        {
          "title": "一、ま行：嘴唇轻轻合起来",
          "body": "买的 ma、米的 mi 都可以借来记音。马有 ma 和 mo 两种字音，只有指定「马路」里的 mo 才是本课的も例音。"
        },
        {
          "title": "二、や行和わ行：空着的格子不是漏字",
          "body": "现在的日语里や行只需要学や、ゆ、よ，わ行学わ、を。其余格子没有独立的新假名，不用拿片假名自己拼一个出来。"
        },
        {
          "title": "三、ら行和ん：记住两个新动作",
          "body": "沪语的 l 只能作为ら行的起点，日语常用轻弹舌尖。另一个ん绝不是固定的 n：嘴巴会预先准备后面那个音的位置，自己还占一拍。",
          "wide": true
        }
      ],
      "chartLead": "清音还剩十五格，另外认识一个独立的拨音ん。点各个假名看详细发音说明；空白格是现代五十音表本来就空着的。",
      "chartHint": "ゆ单独练；ら行仅借沪语元音；ん是位置会变的特殊鼻音，不对应一个固定的沪语字或韵尾。",
      "rows": [
        {
          "id": "ma-row",
          "name": "ま行",
          "latin": "ma / mi / mu / me / mo",
          "heading": "买米的声音，侬一听就晓得",
          "intro": "嘴唇合一下，鼻音 m 起来，再接五个元音。注意马有两种读法，本课选定马路里的 mo。",
          "sounds": [
            {
              "hira": "ま",
              "kata": "マ",
              "romaji": "ma",
              "example": "买",
              "phrase": "买菜的「买」",
              "kind": "close",
              "status": "近音",
              "description": "先借沪语买的 ma，双唇轻合发鼻音 m，再马上张开接 a。这个动作对上海人很熟悉。",
              "tip": "马有 ma 和 mo 两种读法，不能断定所有「马」都是 mo。这里只用买来记ま、用马路里的马来记も。",
              "ipaJa": "[ma]",
              "shReading": {
                "term": "买",
                "spelling": "ma",
                "ipa": "ma",
                "note": ""
              },
              "audioFile": "audio/kana/ma.mp3"
            },
            {
              "hira": "み",
              "kata": "ミ",
              "romaji": "mi",
              "example": "米",
              "phrase": "糯米的「米」",
              "kind": "close",
              "status": "近音",
              "description": "双唇先合一下，再接 i。沪语米的声音就很有帮助。",
              "tip": "双唇先轻轻合上，再打开接一个 i；不要把み拉长。",
              "ipaJa": "[mi]",
              "shReading": {
                "term": "米",
                "spelling": "mi",
                "ipa": "mi",
                "note": ""
              },
              "audioFile": "audio/kana/mi.mp3"
            },
            {
              "hira": "む",
              "kata": "ム",
              "romaji": "mu",
              "example": "模",
              "phrase": "模仿的「模」",
              "kind": "adjust",
              "status": "改 u 口型",
              "description": "模仿的模读 mu，可以借它的声母和大致元音。闭嘴先发 m，再用日语う的唇形念む。",
              "tip": "摸东西的摸常读 moq，有入声尾，不是む的普通同音字。",
              "ipaJa": "[mɯᵝ]",
              "shReading": {
                "term": "模",
                "spelling": "mu",
                "ipa": "mu",
                "note": "限定「模仿」的 mu 读法。"
              },
              "audioFile": "audio/kana/mu.mp3"
            },
            {
              "hira": "め",
              "kata": "メ",
              "romaji": "me",
              "example": "蛮",
              "phrase": "「蛮好」里表示很、颇的蛮",
              "kind": "adjust",
              "status": "需调整",
              "description": "借沪语这个程度副词的 me 类声音。双唇先合，再接え。若侬觉得蛮的元音比较开，就把日语的元音调整得与え一样。",
              "tip": "部分口音的蛮有紧喉起音。日语め不需要这个动作，只要借 me 的近音，调好え的元音。",
              "ipaJa": "[me̞]",
              "shReading": {
                "term": "蛮",
                "spelling": "me",
                "ipa": "me",
                "note": "这里指「很、颇」；部分口音带有紧喉起音。"
              },
              "audioFile": "audio/kana/me.mp3"
            },
            {
              "hira": "も",
              "kata": "モ",
              "romaji": "mo",
              "example": "马",
              "phrase": "限定马路中的 mo",
              "kind": "close",
              "status": "近音",
              "description": "「马路」在市区话常读 mo-lu，第一个声音可以来记も。同一个 m，加 a 是ま，加 o 是も。",
              "tip": "字典也记有 ma 的读法，可能随词或口音变化。这里说的是「马路」这个词，不是给所有马字下定义。",
              "ipaJa": "[mo̞]",
              "shReading": {
                "term": "马",
                "spelling": "mo",
                "ipa": "mo",
                "note": "限定马路的 mo 读法；文读等还有 ma。"
              },
              "chartExample": "马（mo）",
              "audioFile": "audio/kana/mo.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "ま",
              "み",
              "む",
              "め",
              "も"
            ],
            "cue": "买 · 米 · 模（改 u） · 蛮（很） · 马（mo）",
            "description": "再念「ま・も、む・も」两组。口型一换，意思也可能跟着变。",
            "audioFile": "audio/rows/ma-row.mp3"
          }
        },
        {
          "id": "ya-row",
          "name": "や行",
          "latin": "ya / yu / yo",
          "heading": "从「衣」的口型滑过去",
          "intro": "や行只有三个需要新学的假名。舌头先靠近「い」的位置，再顺势滑到 a、u 或 o，动作连成一个音，不要把它们拆成两拍。",
          "sounds": [
            {
              "hira": "や",
              "kata": "ヤ",
              "romaji": "ya",
              "example": "鸦",
              "phrase": "乌鸦的鸦（ia 读法）",
              "kind": "adjust",
              "status": "需调整",
              "description": "沪语乌鸦的后一个音读 ia，给我们很好的滑音线索。日语や从接近い的舌位很快滑到 a。",
              "tip": "ia 只占一个音节，这里转成日语的 ya 一拍。沪语鸦还有 o 读法，别硬套。「夜」的浊气声也跟日语や不同。",
              "ipaJa": "[ja]",
              "shReading": {
                "term": "鸦",
                "spelling": "ia",
                "ipa": "ia",
                "note": "取乌鸦里的 ia；另记有 o 的读法。"
              },
              "chartExample": "鸦（ia）",
              "audioFile": "audio/kana/ya.mp3"
            },
            null,
            {
              "hira": "ゆ",
              "kata": "ユ",
              "romaji": "yu",
              "example": "单独练 yu",
              "phrase": "很短的 y 过渡＋う",
              "kind": "focus",
              "status": "单独练",
              "description": "从い的舌位立刻滑到日语う，只用一个拍子完成。嘴唇不要突然噘成一个很圆的形状。",
              "tip": "沪语雨是撮口元音 y 一类，有读 yeu（[ɦiɤ]）一类。二者都不是日语ゆ，更不能统一写作ユー来教学。",
              "ipaJa": "[jɯᵝ]",
              "shReading": null,
              "audioFile": "audio/kana/yu.mp3"
            },
            null,
            {
              "hira": "よ",
              "kata": "ヨ",
              "romaji": "yo",
              "example": "要",
              "phrase": "想要的「要」",
              "kind": "adjust",
              "status": "元音要调整",
              "description": "沪语的要读 iau，韵母接近 [iɔ]。日语よ同样有个很短的 y 过渡，但要落到标准的お，比沪语 ɔ 稍微收一点。",
              "tip": "不要拖成两拍或长音；不读普通话 yào。",
              "ipaJa": "[jo̞]",
              "shReading": {
                "term": "要",
                "spelling": "iau",
                "ipa": "iɔ",
                "note": "这里指「想要、需要」，不是其他词义；ɔ 比日语 お 开。"
              },
              "audioFile": "audio/kana/yo.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "や",
              "ゆ",
              "よ"
            ],
            "cue": "鸦（ia） · yu（单独练） · 要（改 o）",
            "description": "只有三格。先慢慢滑过去，熟练后每个假名都收成一拍。",
            "audioFile": "audio/rows/ya-row.mp3"
          }
        },
        {
          "id": "ra-row",
          "name": "ら行",
          "latin": "ra / ri / ru / re / ro",
          "heading": "沪语的 l，与日语的舌尖轻弹",
          "intro": "有了拉、里、路、来、老这些熟悉的元音作线索，再学一个轻轻弹舌尖的动作。日语ら行的实际音也有变体，入门时先学常见弹音，不要一直贴着舌头发沪语 l。",
          "sounds": [
            {
              "hira": "ら",
              "kata": "ラ",
              "romaji": "ra",
              "example": "拉",
              "phrase": "只借非入声的 la 读法",
              "kind": "adjust",
              "status": "轻弹舌尖",
              "description": "先借上海话拉的 la 找元音。日语ら常用舌尖轻碰上牙后方一下就离开的弹音；和保持舌尖接触发 l 的方式有所不同。",
              "tip": "沪语拉另有入声 laq；不能将它的短收尾加到日语ら。也不要卷成普通话 r。",
              "ipaJa": "[ɾa]",
              "shReading": {
                "term": "拉",
                "spelling": "la",
                "ipa": "la",
                "note": "限定没有短促收尾的 la；另有 laq，不能一概照搬。"
              },
              "audioFile": "audio/kana/ra.mp3"
            },
            {
              "hira": "り",
              "kata": "リ",
              "romaji": "ri",
              "example": "里",
              "phrase": "里向的「里」",
              "kind": "adjust",
              "status": "轻弹舌尖",
              "description": "沪语里的 li 帮我们找到 i。练日语り时先轻轻弹一下舌尖，再接 i，舌面自然往上抬。",
              "tip": "不必发英语的 r，也不要读成鼻音起头的に。",
              "ipaJa": "[ɾʲi]",
              "shReading": {
                "term": "里",
                "spelling": "li",
                "ipa": "li",
                "note": ""
              },
              "audioFile": "audio/kana/ri.mp3"
            },
            {
              "hira": "る",
              "kata": "ル",
              "romaji": "ru",
              "example": "路",
              "phrase": "马路的「路」",
              "kind": "adjust",
              "status": "舌尖、口型",
              "description": "借沪语路的 lu，做两处调整：舌尖轻弹，元音换成嘴唇较松的日语う。",
              "tip": "上海话路和日语る不是完全同音，既要顾着舌尖，也要顾着嘴唇。",
              "ipaJa": "[ɾɯᵝ]",
              "shReading": {
                "term": "路",
                "spelling": "lu",
                "ipa": "lu",
                "note": ""
              },
              "audioFile": "audio/kana/ru.mp3"
            },
            {
              "hira": "れ",
              "kata": "レ",
              "romaji": "re",
              "example": "来",
              "phrase": "过来的「来」",
              "kind": "adjust",
              "status": "轻弹舌尖",
              "description": "借沪语来的 le 找元音，再练日语的轻弹舌尖。声音落到え，不要拖出尾音。",
              "tip": "沪语来有 e 或较开的 ɛ 类音，日语れ与え的元音要一致。",
              "ipaJa": "[ɾe̞]",
              "shReading": {
                "term": "来",
                "spelling": "le",
                "ipa": "le",
                "note": ""
              },
              "audioFile": "audio/kana/re.mp3"
            },
            {
              "hira": "ろ",
              "kata": "ロ",
              "romaji": "ro",
              "example": "老",
              "phrase": "老朋友的「老」",
              "kind": "adjust",
              "status": "舌尖、元音",
              "description": "沪语老常读 lau（[lɔ]）。日语ろ要将 l 的起音改成轻弹舌尖，并让元音从较开的 ɔ 换到标准お。",
              "tip": "这格只借近音，两个部分都要调整；不把 lau 的拼音当作普通话 lao。",
              "ipaJa": "[ɾo̞]",
              "shReading": {
                "term": "老",
                "spelling": "lau",
                "ipa": "lɔ",
                "note": ""
              },
              "audioFile": "audio/kana/ro.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "ら",
              "り",
              "る",
              "れ",
              "ろ"
            ],
            "cue": "拉（la） · 里 · 路 · 来 · 老（均需调整）",
            "description": "一个音只弹一下舌尖。再试试「な・ら、に・り、ぬ・る」，听出鼻音和弹舌音的区别。",
            "audioFile": "audio/rows/ra-row.mp3"
          }
        },
        {
          "id": "wa-row",
          "name": "わ行",
          "latin": "wa / wo（读o）",
          "heading": "一滑而过的わ，与写作を的o",
          "intro": "现代日语的わ行只有わ、を两个假名。を在今天的标准日语中通常念 o，主要用作语法助词。认得两种字形即可，句子的用法以后再学。",
          "sounds": [
            {
              "hira": "わ",
              "kata": "ワ",
              "romaji": "wa",
              "example": "歪",
              "phrase": "仅借 ua 的读法",
              "kind": "adjust",
              "status": "限定读法",
              "description": "「歪」若念 ua，可以借这个连起来的感觉。日语わ有很短的唇部过渡，马上接 a；不要先完整念一拍う。",
              "tip": "上海话歪也有 hua 读法，日语わ没有这个 h 的开头；日语的唇形也不必噘成很圆。若侬读 hua，直接独立练 wa。",
              "ipaJa": "[wa]（唇形较松）",
              "shReading": {
                "term": "歪",
                "spelling": "ua",
                "ipa": "ua",
                "note": "限定 ua 的读法；另有 hua。"
              },
              "chartExample": "歪（ua）",
              "audioFile": "audio/kana/wa.mp3"
            },
            null,
            null,
            null,
            {
              "hira": "を",
              "kata": "ヲ",
              "romaji": "wo",
              "example": "同 お",
              "phrase": "现代标准日语中，常作助词的を读 o",
              "kind": "close",
              "status": "与お同音",
              "description": "罗马字常写 wo，不过现代标准日语一般读 o，和お一样。写法与语法作用不同，发音不额外加 w。",
              "tip": "部分个别地区、歌唱或特意区分时能听到 wo，这里先学标准读法。",
              "listenCaption": "听お（同音）",
              "ipaJa": "[o̞]",
              "shReading": null,
              "chartExample": "同 お",
              "audioFile": "audio/kana/o.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "わ",
              "を"
            ],
            "cue": "歪（仅 ua 读法） · お（与を同音）",
            "description": "比较「あ・わ」：わ有一个很短的滑动。再念「お・を」：字形不同，现代标准读音一样。",
            "audioFile": "audio/rows/wa-row.mp3"
          }
        }
      ],
      "extra": {
        "id": "nasal",
        "name": "ん（拨音）",
        "chartLabel": "拨音",
        "latin": "N（拨音；罗马字 n）",
        "heading": "ん不是固定的 n：听后面接什么",
        "intro": "沪语的鼻音也有不同位置。日语ん的特别之处在于：同一个假名在词里会随着后续声音改变发音方式，并有一拍的时长。先练词中的ん，不必把它单独念成某个沪语字。",
        "sounds": [
          {
            "hira": "ん",
            "kata": "ン",
            "romaji": "N",
            "example": "没有固定同音字",
            "phrase": "看后面的音决定鼻音的位置",
            "kind": "focus",
            "status": "按后续音变化",
            "description": "日语ん是特殊的一拍。罗马字 n 只是写法，不能规定它每次都念舌尖的 n。后面接ま时闭嘴发 m 类鼻音；接な、た等时舌尖靠前；接か时舌背靠后。词尾也不是所有人都用一个固定的 n 或 ng。",
            "tip": "要留出一拍鼻音的时间，但不要添加「恩」「嗯」这样的额外元音，也不要把沪语侬或心的鼻韵尾直接等同于它。跟着下面五组实际日语词练习。",
            "listenCaption": "听「ほん」",
            "chartExample": "鼻音・一拍",
            "ipaJa": "/N/（随位置变化）",
            "shReading": null,
            "audioFile": "audio/words/hon.mp3"
          }
        ],
        "drill": {
          "sequence": [
            "ほんもの",
            "あんない",
            "きんこ",
            "ほんや",
            "ほん"
          ],
          "cue": "ほ・ん・も・の ／ あ・ん・な・い ／ き・ん・こ ／ ほ・ん・や ／ ほ・ん",
          "description": "听后面的音，再调整嘴巴位置。每个ん都留一拍；自然讲话的实际时长会有变化，不是要求一模一样长。",
          "audioFile": "audio/rows/nasal-words.mp3"
        },
        "nasalExamples": [
          {
            "word": "ほんもの",
            "kanji": "本物",
            "beats": "ほ・ん・も・の",
            "sound": "[m]",
            "context": "ま、ぱ、ば行前",
            "tip": "在も的前面合拢双唇，保持鼻音，就像讲沪语「姆妈」时嘴唇闭住的姆（m̩）的动作。没有额外元音。さんま（秋刀魚）也是同样的动作。",
            "audioFile": "audio/words/honmono.mp3"
          },
          {
            "word": "あんない",
            "kanji": "案内",
            "beats": "あ・ん・な・い",
            "sound": "[n]",
            "context": "な、た、だ行等前",
            "tip": "舌尖靠上牙后方。先发鼻音，再继续下一个音。ん和な所用的位置很接近，但计两拍。",
            "audioFile": "audio/words/annai.mp3"
          },
          {
            "word": "きんこ",
            "kanji": "金庫",
            "beats": "き・ん・こ",
            "sound": "[ŋ]",
            "context": "か、が行前",
            "tip": "舌背靠软腭，像沪语五的部分鼻音感觉。不要让舌尖去碰牙龈。",
            "audioFile": "audio/words/kinko.mp3"
          },
          {
            "word": "ほんや",
            "kanji": "本屋",
            "beats": "ほ・ん・や",
            "sound": "鼻化音",
            "context": "元音、や、わ行前",
            "tip": "鼻音与相邻的元音或滑音相连，听起来常有鼻化的声音；不必刻意把嘴闭住或加一个 n。",
            "audioFile": "audio/words/honya.mp3"
          },
          {
            "word": "ほん",
            "kanji": "本",
            "beats": "ほ・ん",
            "sound": "常为后部鼻音，亦有鼻化等变体",
            "context": "词尾、句末；摩擦音前亦可能较靠后",
            "tip": "词尾常用比普通话 -ng 更靠后的鼻音（常记 [ɴ]），也有随说话人和相邻音而变的读法。轻轻收住鼻音，别强行卡在喉咙。",
            "audioFile": "audio/words/hon.mp3"
          }
        ],
        "compareTitle": "用上海话找鼻音动作，而不是硬配一个字",
        "compareNotes": [
          {
            "word": "姆妈",
            "reading": {
              "term": "姆妈",
              "spelling": "m-ma",
              "ipa": "m̩ ma",
              "note": ""
            },
            "body": "姆是成音节的双唇鼻音。只借嘴唇闭住的动作，可以帮忙练ほんもの（本物）、さんま（秋刀魚）里的ん。"
          },
          {
            "word": "五／鱼（ng 读法）",
            "reading": {
              "term": "五",
              "spelling": "ng",
              "ipa": "ŋ̍",
              "note": "鱼也有 ng 读法，另有 yu 等读法。"
            },
            "body": "舌背发声的成音节鼻音可以帮助体会か行前的ん，并不是日语所有ん的读法。"
          },
          {
            "word": "侬",
            "reading": {
              "term": "侬",
              "spelling": "non",
              "ipa": "noŋ",
              "note": ""
            },
            "body": "这是一个有鼻韵尾的沪语音节。即便为了让日本人看懂而粗略写成ノン，也仍旧只有一个沪语音节；日语 の・ん 却占两拍。"
          },
          {
            "word": "侬好",
            "reading": {
              "term": "侬好",
              "spelling": "non hau",
              "ipa": "noŋ hɔ",
              "note": ""
            },
            "body": "不是标准日语ノンホ的三个拍子，也不是把no和n、ho逐字拼成上海话。"
          }
        ]
      },
      "shanghai": [
        {
          "word": "乌鸦",
          "kana": "ウヤ",
          "meaning": "乌鸦",
          "shReading": {
            "term": "乌鸦",
            "spelling": "u-ia",
            "ipa": "u ia",
            "note": ""
          },
          "note": "取乌鸦实际记录的读法；日语ウ和ヤ的动作有微调。"
        },
        {
          "word": "糯米",
          "kana": "ヌミ",
          "meaning": "糯米",
          "shReading": {
            "term": "糯米",
            "spelling": "nu-mi",
            "ipa": "nu mi",
            "note": ""
          },
          "note": "糯读 nu，米读 mi；ヌ的 u 还要换成日语的口型。"
        },
        {
          "word": "马路",
          "kana": "モル",
          "meaning": "马路",
          "shReading": {
            "term": "马路",
            "spelling": "mo-lu",
            "ipa": "mo lu",
            "note": ""
          },
          "note": "这个词里的马读 mo；日语ル另外要改舌尖和 u。"
        },
        {
          "word": "蛮",
          "kana": "メ",
          "meaning": "很、颇（蛮好）",
          "shReading": {
            "term": "蛮",
            "spelling": "me",
            "ipa": "me",
            "note": "这里指「很、颇」；部分口音带有紧喉起音。"
          },
          "note": "这里指「蛮好」里表示很、颇的蛮；元音接近 me。"
        },
        {
          "word": "米",
          "kana": "ミ",
          "meaning": "米、粮食",
          "shReading": {
            "term": "米",
            "spelling": "mi",
            "ipa": "mi",
            "note": ""
          },
          "note": "用嘴唇轻合的 m 接上 i，和日语み很接近。"
        },
        {
          "word": "妈妈",
          "kana": "ママ",
          "meaning": "妈妈",
          "shReading": {
            "term": "妈妈",
            "spelling": "ma-ma",
            "ipa": "ma ma",
            "note": ""
          },
          "note": "上海还常称姆妈，姆的鼻音单独在本课拨音讲解。"
        },
        {
          "word": "买",
          "kana": "マ",
          "meaning": "购买",
          "shReading": {
            "term": "买",
            "spelling": "ma",
            "ipa": "ma",
            "note": ""
          },
          "note": "买的 ma 与马路的 mo 不一样。"
        },
        {
          "word": "模",
          "kana": "ム",
          "meaning": "模仿的模",
          "shReading": {
            "term": "模",
            "spelling": "mu",
            "ipa": "mu",
            "note": "限定「模仿」的 mu 读法。"
          },
          "note": "不选带入声的摸。"
        },
        {
          "word": "马",
          "kana": "モ",
          "meaning": "马路中的马",
          "shReading": {
            "term": "马",
            "spelling": "mo",
            "ipa": "mo",
            "note": "限定马路的 mo 读法；文读等还有 ma。"
          },
          "note": "也有 ma 字音，本卡只选马路里的 mo。"
        },
        {
          "word": "路",
          "kana": "ル",
          "meaning": "路",
          "shReading": {
            "term": "路",
            "spelling": "lu",
            "ipa": "lu",
            "note": ""
          },
          "note": "沪语 lu 与日语る并非同音，舌尖和元音均需调整。"
        }
      ],
      "japanese": [
        {
          "kana": "まち",
          "kanji": "町",
          "meaning": "街道、城镇",
          "mnemonic": "买・鸡",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/machi.mp3"
        },
        {
          "kana": "みみ",
          "kanji": "耳",
          "meaning": "耳朵",
          "mnemonic": "米・米",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/mimi.mp3"
        },
        {
          "kana": "むし",
          "kanji": "虫",
          "meaning": "虫子",
          "mnemonic": "模*・西",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/mushi.mp3"
        },
        {
          "kana": "め",
          "kanji": "目",
          "meaning": "眼睛",
          "mnemonic": "蛮（很）",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/me.mp3"
        },
        {
          "kana": "もも",
          "kanji": "桃",
          "meaning": "桃子",
          "mnemonic": "马(mo)・马(mo)",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/momo.mp3"
        },
        {
          "kana": "やま",
          "kanji": "山",
          "meaning": "山",
          "mnemonic": "鸦(ia)・买",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/yama.mp3"
        },
        {
          "kana": "ゆめ",
          "kanji": "夢",
          "meaning": "梦",
          "mnemonic": "yu（单练）・蛮（很）",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/yume.mp3"
        },
        {
          "kana": "よる",
          "kanji": "夜",
          "meaning": "夜晚",
          "mnemonic": "要（调o）・路（轻弹、改u）",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/yoru.mp3"
        },
        {
          "kana": "さくら",
          "kanji": "桜",
          "meaning": "樱花",
          "mnemonic": "啥・哥*・拉（轻弹）",
          "accent": [
            0
          ],
          "accentNote": "指树和花；不用作人名的特殊调型。",
          "audioFile": "audio/words/sakura.mp3"
        },
        {
          "kana": "わたし",
          "kanji": "私",
          "meaning": "我",
          "mnemonic": "wa（单练）・带(ta)・西",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/watashi.mp3"
        },
        {
          "kana": "ほん",
          "kanji": "本",
          "meaning": "书",
          "mnemonic": "花(ho)・鼻音（词尾）",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/hon.mp3"
        },
        {
          "kana": "にほん",
          "kanji": "日本",
          "meaning": "日本",
          "mnemonic": "年・花(ho)・鼻音（词尾）",
          "accent": [
            2
          ],
          "accentNote": "这里仅讲にほん，不是にっぽん。",
          "audioFile": "audio/words/nihon.mp3"
        },
        {
          "kana": "みかん",
          "kanji": "蜜柑",
          "meaning": "橘子",
          "mnemonic": "米・价(ka)・鼻音（词尾）",
          "accent": [
            1
          ],
          "accentNote": "指水果，不是同音的「未完」。",
          "audioFile": "audio/words/mikan.mp3"
        },
        {
          "kana": "ほんもの",
          "kanji": "本物",
          "meaning": "真品、真的东西",
          "mnemonic": "ほ・鼻音（闭唇）・马（mo）・の",
          "accent": [
            0
          ],
          "accentNote": "ん接ま行的も时，先合拢双唇。",
          "audioFile": "audio/words/honmono.mp3"
        },
        {
          "kana": "しんかんせん",
          "kanji": "新幹線",
          "meaning": "新干线",
          "mnemonic": "六拍：し・ん・か・ん・せ・ん；三个ん的位置不同。",
          "accent": [
            3
          ],
          "accentNote": "第一个ん在か前为舌背鼻音；中间在せ前可较靠后或鼻化；最后为词尾。",
          "audioFile": "audio/words/shinkansen.mp3"
        },
        {
          "kana": "あんない",
          "kanji": "案内",
          "meaning": "介绍、引导",
          "accent": [
            3
          ],
          "accentNote": "",
          "mnemonic": "阿(a)・鼻音（舌尖）・奶・衣",
          "audioFile": "audio/words/annai.mp3"
        },
        {
          "kana": "きんこ",
          "kanji": "金庫",
          "meaning": "保险箱",
          "accent": [
            1
          ],
          "accentNote": "",
          "mnemonic": "ki（单练）・鼻音（舌背）・瓜",
          "audioFile": "audio/words/kinko.mp3"
        },
        {
          "kana": "ほんや",
          "kanji": "本屋",
          "meaning": "书店",
          "accent": [
            1
          ],
          "accentNote": "",
          "mnemonic": "花(ho)・鼻音（鼻化等）・鸦(ia)",
          "audioFile": "audio/words/honya.mp3"
        }
      ],
      "quiz": [
        {
          "prompt": "用指定的沪语读法记假名，哪组最合适？",
          "options": [
            "买＝モ，马路的马＝マ",
            "买＝マ，马路的马＝モ",
            "买＝メ，马路的马＝ム"
          ],
          "answer": "买＝マ，马路的马＝モ",
          "explanation": "买读 ma、马路里的马读 mo；马还有其他读法。"
        },
        {
          "prompt": "哪个例字可以帮助记日语む？",
          "options": [
            "摸东西的摸",
            "模仿的模",
            "蛮好的蛮",
            "马路的马"
          ],
          "answer": "模仿的模",
          "explanation": "模仿的模读 mu；日常摸为 moq（入声），不作む的同音。"
        },
        {
          "prompt": "沪语「雨」能直接当作日语ゆ吗？",
          "options": [
            "完全同音",
            "不能；日语是很短的 y＋う",
            "只要拖长就可以"
          ],
          "answer": "不能；日语是很短的 y＋う",
          "explanation": "雨的撮口元音与日语ゆ的声音不同。"
        },
        {
          "prompt": "日语ら行该怎样练？",
          "options": [
            "轻轻弹一下舌尖",
            "舌头一直贴住发 l",
            "卷舌发长长的 r"
          ],
          "answer": "轻轻弹一下舌尖",
          "explanation": "从沪语 l 元音出发，改成日语常见的弹音。"
        },
        {
          "prompt": "现代标准日语里を通常与哪个假名同音？",
          "options": [
            "わ",
            "う",
            "お",
            "よ"
          ],
          "answer": "お",
          "explanation": "通常读 o，保留不同字形作助词。"
        },
        {
          "prompt": "さんま的ん在ま的前面，怎样发鼻音？",
          "options": [
            "双唇闭合，像 m",
            "舌尖抵上牙，固定 n",
            "永远念成 ng"
          ],
          "answer": "双唇闭合，像 m",
          "explanation": "后面是ま，先用双唇位置保持鼻音。"
        },
        {
          "prompt": "きんこ的ん靠哪里发？",
          "options": [
            "只用双唇",
            "舌背靠软腭",
            "每次都加一个恩"
          ],
          "answer": "舌背靠软腭",
          "explanation": "后面是か行的こ，ん一般为舌背鼻音 [ŋ]。"
        },
        {
          "prompt": "にほん（日语日本）是几拍？",
          "options": [
            "两拍",
            "三拍",
            "四拍"
          ],
          "answer": "三拍",
          "explanation": "に・ほ・ん。有三拍；日本（にほん）为②型，ほ之后降下去。"
        },
        {
          "prompt": "新幹線（しんかんせん）里的三个ん会不会总是同一个音？",
          "options": [
            "总是同一个 n",
            "总是同一个 ng",
            "不一定，发音随位置和后续音改变"
          ],
          "answer": "不一定，发音随位置和后续音改变",
          "explanation": "第一个在か前，中间在せ前，一个在词末。它们都各占一拍，但发音位置并不固定。"
        },
        {
          "prompt": "わたし（私）是什么意思？",
          "options": [
            "你",
            "我",
            "日本",
            "猫"
          ],
          "answer": "我",
          "explanation": "わたし＝我，⓪平板型。"
        }
      ],
      "readingExtras": [
        {
          "kana": "さんま",
          "kanji": "秋刀魚",
          "meaning": "秋刀鱼",
          "mnemonic": "啥・鼻音（闭唇）・买",
          "accent": [
            0
          ],
          "accentNote": "",
          "reason": "录音待补"
        }
      ]
    },
    "05": {
      "title": "清音变浊音",
      "subtitle": "浊音・半浊音",
      "metaLabel": "25 个带点假名",
      "headline": "两点一圈，沪语里早有这些声音。",
      "lead": "前四课终于认齐了基本假名。这回只在熟悉的假名右上角加点东西，就能读出一批新声音。会讲上海闲话的人有个好处：清音与浊音的区别并不陌生。我们不急着背满满一张表，先学が、だ，再来学ざ、ば和ぱ。",
      "introTitle": "先认两种记号",
      "introNotes": [
        {
          "title": "一、两小点「゛」叫浊点（濁点）",
          "body": "か变成が，さ变成ざ，た变成だ，は变成ば。别看只多了两点，换了开头的辅音就可能换了一个词。例如かき与かぎ开头一样，最后的き、ぎ却不同。今天有20个浊音假名。"
        },
        {
          "title": "二、小圆圈「゜」叫半浊点（半濁点）",
          "body": "は行还可以加小圆圈变成ぱ行：ぱ、ぴ、ぷ、ぺ、ぽ。这五个音实际上是清音 p，并不是介于清音浊音之间的第三种浊音。沪语爸爸的 pa、排队的 ba，能帮我们体会这两类起音的区别。"
        },
        {
          "title": "三、把沪语的长处用起来",
          "body": "普通话的 b、d、g 拼音并不表示日语的浊 b、d、g。沪语有清浊对立，熟悉啥／柴、带／大、比／皮这些起音的侬，可以借现成的发音感觉。不过沪语有些浊声母在词首发得较轻、带气声，日语也会随语境变化，所以最后要跟真人录音，不要只靠摸喉咙判断。",
          "wide": true
        },
        {
          "title": "四、分开三次学也可以",
          "body": "第一遍认が行与だ行；第二遍练ざ行，特别是じ、ず，以及同音不同字的ぢ、づ；第三遍对照ば行、ぱ行。每一格仍只占一拍。虽然有25个字形，但ぢ／じ、づ／ず在现代标准语中通常同音。",
          "wide": true
        }
      ],
      "chartTitle": "今天的浊音・半浊音表",
      "chartLead": "五行，共25个新字形。平片假名随时切换；点任一格可以跳去仔细练。ぢ和づ也列在だ行，但读音先按じ、ず记。",
      "chartHint": "只有が、ざ、だ、ば行用浊点；ぱ行用半浊点。表中的沪语仅帮助找声音，不存在每个日语音都有完美对应的汉字。",
      "rows": [
        {
          "id": "ga-row",
          "name": "が行",
          "latin": "ga / gi / gu / ge / go",
          "heading": "从か行换成浊起音",
          "intro": "两个小点把 ka、ki、ku、ke、ko 变成 ga、gi、gu、ge、go。舌根的位置差不多，起音换成浊音。词中 が行有时还会出现较软的音或鼻浊音，这些是自然变体；入门先练清楚的 g。",
          "sounds": [
            {
              "hira": "が",
              "kata": "ガ",
              "romaji": "ga",
              "example": "茄",
              "phrase": "茄子、番茄中的「茄」",
              "kind": "close",
              "status": "借浊声母",
              "description": "侬先念一念茄（ga），再念第一课的か。两者都靠舌根挡住气流，が的起音是浊音 g。发得自然就好，不用特别使劲，也不必把声音压得很重。",
              "tip": "沪语词首的浊声母有时听起来带一点气声，不一定每个人都在闭塞时持续发声。日语练习以录音为准；不要为了模仿沪语，把が读成带额外 h 的音。",
              "ipaJa": "[ɡa]",
              "shReading": {
                "term": "茄",
                "spelling": "ga",
                "ipa": "ɡa",
                "note": "限所示 ga 字音；有些词或口音使用 jia。"
              },
              "audioFile": "audio/kana/ga.mp3"
            },
            {
              "hira": "ぎ",
              "kata": "ギ",
              "romaji": "gi",
              "example": "茄的 g ＋ 衣",
              "phrase": "先做 g 的动作，再接日语い",
              "kind": "focus",
              "status": "单独练 g+i",
              "description": "和き一样，ぎ的舌头会因为后面的 i 略微往前抬，但起音仍然是短暂的 g 塞音。把が的元音换成い，再听录音对照。",
              "tip": "棋、旗等沪语字常是 ji（舌面塞擦音），比较接近日语じ，不是ぎ。没有合适的整字就拆开练。",
              "ipaJa": "[ɡʲi]",
              "shReading": null,
              "audioFile": "audio/kana/gi.mp3",
              "chartExample": "g＋衣"
            },
            {
              "hira": "ぐ",
              "kata": "グ",
              "romaji": "gu",
              "example": "茄的 g ＋ 哥的韵母",
              "phrase": "用浊 g 接日语う",
              "kind": "focus",
              "status": "换 g、改 u",
              "description": "先体会茄的浊声母，再像念哥一样准备 u 类元音，但嘴唇不要噘得太圆。舌背轻轻挡住，放开以后接上一个日语う。",
              "tip": "哥是清音 ku，不是ぐ。把清浊和元音口型分开调整，既不要读成く，也不要在中间加一个音。",
              "ipaJa": "[ɡɯᵝ]",
              "shReading": null,
              "audioFile": "audio/kana/gu.mp3",
              "chartExample": "g＋う"
            },
            {
              "hira": "げ",
              "kata": "ゲ",
              "romaji": "ge",
              "example": "茄的 g ＋ 爱",
              "phrase": "把 g 和え连在一起",
              "kind": "focus",
              "status": "单独练 g+e",
              "description": "先念が，留住起音，把后面的 a 换成え。侬已经会念沪语爱了，可以借这个 e 类元音，连起来只念一拍。",
              "tip": "沪语盖的 ke 是清音，不能直接给げ当同音字。这里用两个已经学过的发音动作组合。",
              "ipaJa": "[ɡe̞]",
              "shReading": null,
              "audioFile": "audio/kana/ge.mp3",
              "chartExample": "g＋爱"
            },
            {
              "hira": "ご",
              "kata": "ゴ",
              "romaji": "go",
              "example": "茄的 g ＋ 瓜的韵母",
              "phrase": "先练 g，再接 お",
              "kind": "focus",
              "status": "单独练 g+o",
              "description": "舌背的动作和が一样，后面的元音换成お。念上海话西瓜的瓜（ko），再把开头的 k 换成日语 g，听一听こ和ご。",
              "tip": "不能看普通话的「狗」就拿来给ご注音。沪语狗的元音也不同；这里只借真正有用的 g 和 o 两个部分。",
              "ipaJa": "[ɡo̞]",
              "shReading": null,
              "audioFile": "audio/kana/go.mp3",
              "chartExample": "g＋お"
            }
          ],
          "drill": {
            "sequence": [
              "が",
              "ぎ",
              "ぐ",
              "げ",
              "ご"
            ],
            "cue": "茄（ga） · g＋衣 · g＋う · g＋爱 · g＋お",
            "description": "先跟一遍五格，再比较か・が、き・ぎ、こ・ご。不要给鼻浊音另外加一个ん。",
            "audioFile": "audio/rows/ga-row.mp3"
          }
        },
        {
          "id": "za-row",
          "name": "ざ行",
          "latin": "za / ji / zu / ze / zo",
          "heading": "借棋、坐、茶，留意じ与ず",
          "intro": "从さ行变来后，读音并不全部是规则的 z 加五元音：じ的舌面位置与し相近，ず的元音是日语う。ざ、ず、ぜ、ぞ在词首常带短暂的塞擦起音，词中也可读浊擦音。",
          "sounds": [
            {
              "hira": "ざ",
              "kata": "ザ",
              "romaji": "za",
              "example": "柴",
              "phrase": "取柴的 za 字音",
              "kind": "adjust",
              "status": "借 z 起音",
              "description": "沪语柴的起音可以帮助侬找到浊擦音 z。日语ざ在词首也常有一点先挡住再放开的感觉，像很短的 dz 加 a，不需要使劲把两个音拆开。",
              "tip": "ざ不是普通话的 zā：普通话 z 是清塞擦音，沪语浊起音是更合适的线索。不同语境下日语ざ行的擦音和塞擦音会有所变化。",
              "ipaJa": "[d͡za]～[za]",
              "shReading": {
                "term": "柴",
                "spelling": "za",
                "ipa": "za",
                "note": "这里只取 za 的字音。"
              },
              "audioFile": "audio/kana/za.mp3"
            },
            {
              "hira": "じ",
              "kata": "ジ",
              "romaji": "ji",
              "example": "棋",
              "phrase": "下棋的「棋」",
              "kind": "close",
              "status": "近音",
              "description": "念沪语棋的 ji，舌头前部抬起来，接近第二课ち、し的位置。日语じ可能带一点短暂的堵住再擦出的声音，或较连续的浊摩擦声。它不是英语字母 J 的名字。",
              "tip": "沪语「字」一般是 zy 类的音节（舌尖元音），并非じ的完整同音字。棋的舌面起音更可用；注意实际沪语浊音也可能带气声。",
              "ipaJa": "[d͡ʑi]～[ʑi]",
              "shReading": {
                "term": "棋",
                "spelling": "ji",
                "ipa": "d͡ʑi",
                "note": "这里借舌面浊起音和 i。"
              },
              "audioFile": "audio/kana/ji.mp3"
            },
            {
              "hira": "ず",
              "kata": "ズ",
              "romaji": "zu",
              "example": "坐",
              "phrase": "坐下来中的「坐」",
              "kind": "adjust",
              "status": "借 z、改 u",
              "description": "沪语坐读 zu，可以借浊 z 的起音。嘴唇再放松些，换成日语う的口型。词首的ず可能带一个很短的 d 起头，词中也可能只是浊擦音。",
              "tip": "别念成普通话「租」或「字」：日语的后半段是う的元音，不是普通话 z 后面的特殊舌尖元音。",
              "ipaJa": "[d͡zɯᵝ]～[zɯᵝ]",
              "shReading": {
                "term": "坐",
                "spelling": "zu",
                "ipa": "zu",
                "note": ""
              },
              "audioFile": "audio/kana/zu.mp3"
            },
            {
              "hira": "ぜ",
              "kata": "ゼ",
              "romaji": "ze",
              "example": "才",
              "phrase": "人才的「才」",
              "kind": "adjust",
              "status": "近音需调整",
              "description": "借才的 ze 类声音，把后面的元音调整到え。念せ与ぜ时，先保持舌头位置差不多，注意起音是否有浊音的感觉。",
              "tip": "沪语的 e 可能稍开；日语只要稳定地接上え。不要把ぜ读成英语字母 Z 的完整名字。",
              "ipaJa": "[d͡ze̞]～[ze̞]",
              "shReading": {
                "term": "才",
                "spelling": "ze",
                "ipa": "ze",
                "note": "元音可稍开。"
              },
              "audioFile": "audio/kana/ze.mp3"
            },
            {
              "hira": "ぞ",
              "kata": "ゾ",
              "romaji": "zo",
              "example": "茶",
              "phrase": "吃茶、茶杯的「茶」",
              "kind": "close",
              "status": "借近音",
              "description": "沪语茶的 zo 是很顺手的助记。日语ぞ用浊 z／dz 的起音，接上お的元音。和そ来回念几遍，体会有没有浊起音。",
              "tip": "茶请念上海话，不是普通话 chá。日语的 o 元音和沪语习惯可能略有不同，以录音为准。",
              "ipaJa": "[d͡zo̞]～[zo̞]",
              "shReading": {
                "term": "茶",
                "spelling": "zo",
                "ipa": "zo",
                "note": ""
              },
              "audioFile": "audio/kana/zo.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "ざ",
              "じ",
              "ず",
              "ぜ",
              "ぞ"
            ],
            "cue": "柴 · 棋 · 坐（改 u） · 才（改 e） · 茶",
            "description": "慢慢听し・じ和す・ず。一个假名一个拍子，别把じ念成两个独立音。",
            "audioFile": "audio/rows/za-row.mp3"
          }
        },
        {
          "id": "da-row",
          "name": "だ行",
          "latin": "da / ji (di) / zu (du) / de / do",
          "heading": "带和大，另外两个熟面孔",
          "intro": "た、て、と的浊音是だ、で、ど。可是现代标准日语里，ち加点得到的ぢ通常与じ同音，つ加点得到的づ通常与ず同音。它们不是英语 di、du，也不需要另外发出 d 的名字。",
          "sounds": [
            {
              "hira": "だ",
              "kata": "ダ",
              "romaji": "da",
              "example": "大",
              "phrase": "交大、不大中的「大」（da 字音）",
              "kind": "close",
              "status": "借浊声母",
              "description": "侬已经熟悉上海话带（ta）和大（da）的区别。日语た和だ也有类似的清浊差别。舌尖、舌前部短暂抵住上牙后方，再放开接 a。",
              "tip": "沪语大还常读 du；此处仅借 da。日语 d 不必像普通话送气 t 那样往外喷气。",
              "ipaJa": "[da]",
              "shReading": {
                "term": "大",
                "spelling": "da",
                "ipa": "da",
                "note": "取交大、不大的 da 字音，另有 du。"
              },
              "audioFile": "audio/kana/da.mp3"
            },
            {
              "hira": "ぢ",
              "kata": "ヂ",
              "romaji": "di",
              "example": "同 じ",
              "phrase": "读 ji；字形由ち加两点得到",
              "kind": "focus",
              "status": "与じ同音",
              "description": "看起来像ち加了两点，现代标准日语中却通常和じ同音。从前一行的じ直接沿用发音即可；单独认字不必学一套新的声音。",
              "tip": "常见例子是鼻血（はなぢ）：はな＋ち，后一部分变成ぢ；一般表示 ji 的时候多写じ。别把它读成日语的 di（ディ）。",
              "ipaJa": "[d͡ʑi]～[ʑi]",
              "shReading": null,
              "audioFile": "audio/kana/ji.mp3",
              "romanLabel": "ji（di）",
              "chartExample": "同 じ",
              "audioLabel": "ぢ（与じ同音）"
            },
            {
              "hira": "づ",
              "kata": "ヅ",
              "romaji": "du",
              "example": "同 ず",
              "phrase": "读 zu；字形由つ加两点得到",
              "kind": "focus",
              "status": "与ず同音",
              "description": "现代标准日语里，づ和ず通常是一样的音。写的时候要分清两个假名，练习读音时可以先把它们当作同一个声音来学。",
              "tip": "例：手作り（てづくり）、続く（つづく）。有些方言仍区别四つ仮名；这里学现代标准语，不把づ念成ドゥ。",
              "ipaJa": "[d͡zɯᵝ]～[zɯᵝ]",
              "shReading": null,
              "audioFile": "audio/kana/zu.mp3",
              "romanLabel": "zu（du）",
              "chartExample": "同 ず",
              "audioLabel": "づ（与ず同音）"
            },
            {
              "hira": "で",
              "kata": "デ",
              "romaji": "de",
              "example": "袋",
              "phrase": "袋子的「袋」",
              "kind": "close",
              "status": "借近音",
              "description": "上海话袋读 de。这个音给了我们日语で的好线索：舌尖挡一下，再接え。对照念て、で，尽量只改变起音的清浊。",
              "tip": "沪语 d 在某些人的发音里会带气声，日语で不用再加 h。不要先发 d 的名字再念 e。",
              "ipaJa": "[de̞]",
              "shReading": {
                "term": "袋",
                "spelling": "de",
                "ipa": "de",
                "note": "取市区 de 类读法。"
              },
              "audioFile": "audio/kana/de.mp3"
            },
            {
              "hira": "ど",
              "kata": "ド",
              "romaji": "do",
              "example": "大（da）的 d ＋ お",
              "phrase": "单独练 do",
              "kind": "focus",
              "status": "单独练 d+o",
              "description": "先用だ的 d 起音，把 a 换成お。念得像一个完整的短音，不是 d 和 o 两个拍子。",
              "tip": "沪语豆、头读 deu 一类，后面的韵母不是标准的日语お；度也常读 du。不要因为汉字普通话是 dou/du 就直接把它们写成ド。",
              "ipaJa": "[do̞]",
              "shReading": null,
              "audioFile": "audio/kana/do.mp3",
              "chartExample": "d＋お"
            }
          ],
          "drill": {
            "sequence": [
              "だ",
              "ぢ",
              "づ",
              "で",
              "ど"
            ],
            "cue": "大（da） · 同じ · 同ず · 袋 · d＋お",
            "description": "听整行时特别留意第二、三格：这里沿用じ和ず的读音，字形仍是ぢ、づ。",
            "audioFile": "audio/rows/da-row.mp3"
          }
        },
        {
          "id": "ba-row",
          "name": "ば行",
          "latin": "ba / bi / bu / be / bo",
          "heading": "双唇发浊音，借排、皮、婆",
          "intro": "は行加两点以后就不再用 h 或 f 的起音，而是用 b。嘴唇合一下又分开，元音仍沿用前四课学过的五个元音。比一比后面的ぱ行，注意清浊。",
          "sounds": [
            {
              "hira": "ば",
              "kata": "バ",
              "romaji": "ba",
              "example": "排",
              "phrase": "排队的「排」",
              "kind": "close",
              "status": "借浊声母",
              "description": "先把双唇合拢，再轻轻放开，接 a。沪语排的 ba 可以帮侬找到 b 的感觉。拿爸爸的清音 p 与排的浊音 b 比较，日语ぱ、ば也靠这样的区别。",
              "tip": "は是 h 起音，ば已经变成双唇塞音 b；不是把は多用一点力或者多吹一点气。",
              "ipaJa": "[ba]",
              "shReading": {
                "term": "排",
                "spelling": "ba",
                "ipa": "ba",
                "note": ""
              },
              "audioFile": "audio/kana/ba.mp3"
            },
            {
              "hira": "び",
              "kata": "ビ",
              "romaji": "bi",
              "example": "皮",
              "phrase": "皮鞋的「皮」",
              "kind": "close",
              "status": "借近音",
              "description": "先念上海话皮的 bi，再听日语び。嘴唇开开合合的动作要短，后面接清楚的い。和ぴ比一比，b 的声音比较有浊音的感觉。",
              "tip": "不要用普通话 bi 来替代。普通话拼音 b 与沪语拼音 b 在这里不是一个发音概念。",
              "ipaJa": "[bi]",
              "shReading": {
                "term": "皮",
                "spelling": "bi",
                "ipa": "bi",
                "note": ""
              },
              "audioFile": "audio/kana/bi.mp3"
            },
            {
              "hira": "ぶ",
              "kata": "ブ",
              "romaji": "bu",
              "example": "婆",
              "phrase": "婆婆的「婆」",
              "kind": "adjust",
              "status": "借 b、改 u",
              "description": "沪语婆婆的 bu 可以帮忙记ぶ。先合一下嘴唇，再发日语う，唇形比典型沪语 u 稍松。ぶ只占一拍。",
              "tip": "布是清音 pu，记ぷ更合适；婆、布在上海话里就有这种起音差别。不要把ぶ误读成ふ。",
              "ipaJa": "[bɯᵝ]",
              "shReading": {
                "term": "婆",
                "spelling": "bu",
                "ipa": "bu",
                "note": ""
              },
              "audioFile": "audio/kana/bu.mp3"
            },
            {
              "hira": "べ",
              "kata": "ベ",
              "romaji": "be",
              "example": "陪",
              "phrase": "陪人家的「陪」",
              "kind": "close",
              "status": "借近音",
              "description": "沪语陪读 be 类，可以直接用 b 的双唇动作找べ，再把元音对准日语え。べ和ぺ的区别在起音，不在 e。",
              "tip": "两点是浊点，不是表示重读或长音。べ还是一拍，不能故意拖长补偿。",
              "ipaJa": "[be̞]",
              "shReading": {
                "term": "陪",
                "spelling": "be",
                "ipa": "be",
                "note": "元音可稍开。"
              },
              "audioFile": "audio/kana/be.mp3"
            },
            {
              "hira": "ぼ",
              "kata": "ボ",
              "romaji": "bo",
              "example": "爬的 bo 字音",
              "phrase": "只借所示读法",
              "kind": "adjust",
              "status": "限定 bo",
              "description": "字表也收沪语爬的 bo 读法；若侬平时用的是 ba，就不要硬把那个音当ぼ。保留 b 的嘴唇动作，换成お就能独立练好ぼ。",
              "tip": "这里不给爬的所有用法规定同一个读音。听ぼ和ば，再比较ぼ和ぽ。",
              "ipaJa": "[bo̞]",
              "shReading": {
                "term": "爬",
                "spelling": "bo",
                "ipa": "bo",
                "note": "另有 ba 字音；不指定全体上海人使用 bo。"
              },
              "audioFile": "audio/kana/bo.mp3",
              "chartExample": "爬（bo）"
            }
          ],
          "drill": {
            "sequence": [
              "ば",
              "び",
              "ぶ",
              "べ",
              "ぼ"
            ],
            "cue": "排 · 皮 · 婆（改 u） · 陪 · 爬（bo）",
            "description": "先练ば、び、ぶ；再听べ和ぼ。沪语词首的实际浊音跟日语未必完全相同。",
            "audioFile": "audio/rows/ba-row.mp3"
          }
        },
        {
          "id": "pa-row",
          "name": "ぱ行",
          "latin": "pa / pi / pu / pe / po",
          "heading": "小圆圈不是把浊音念一半",
          "intro": "半浊音这个名字是日语假名的传统叫法。实际发音都是清 p 起头。侬讲爸爸、比、布、杯时已经做过很多次相似的双唇动作；现在把后面的元音换成日语即可。",
          "sounds": [
            {
              "hira": "ぱ",
              "kata": "パ",
              "romaji": "pa",
              "example": "爸",
              "phrase": "爸爸的「爸」",
              "kind": "close",
              "status": "借清 p",
              "description": "双唇合拢，迅速张开接 a，不带 b 那样的浊起音。上海话爸爸的 pa 是很实用的提示。摸着喉咙，先念ぱ，再念ば，体会开头的区别。",
              "tip": "小圆圈叫半浊点，但ぱ不是“半个浊音”，它是清音 p。日语 p 的送气程度会随环境变化，不必刻意喷一大口气。",
              "ipaJa": "[pa]",
              "shReading": {
                "term": "爸",
                "spelling": "pa",
                "ipa": "pa",
                "note": "取爸爸的 pa 读法。"
              },
              "audioFile": "audio/kana/pa.mp3"
            },
            {
              "hira": "ぴ",
              "kata": "ピ",
              "romaji": "pi",
              "example": "比",
              "phrase": "比赛的「比」",
              "kind": "close",
              "status": "借近音",
              "description": "拿上海话比（pi）和皮（bi）做个对照。前者的清 p 更接近日语ぴ，后者用来记び。嘴唇挡一下放开，再念一个 i。",
              "tip": "沪语拼音 p 不是普通话 p 的简单对应；这里看实际起音，别靠拼写猜。",
              "ipaJa": "[pi]",
              "shReading": {
                "term": "比",
                "spelling": "pi",
                "ipa": "pi",
                "note": ""
              },
              "audioFile": "audio/kana/pi.mp3"
            },
            {
              "hira": "ぷ",
              "kata": "プ",
              "romaji": "pu",
              "example": "布",
              "phrase": "一块布的「布」",
              "kind": "adjust",
              "status": "借 p、改 u",
              "description": "借沪语布（pu）的清 p，接上日语う。把唇形放松，念ぷ和ぶ时保持后面的元音一样，再专心体会起音的清浊。",
              "tip": "ぷ不是プー；听到它本身只有一拍。长音符号的用法放在下一课讲。",
              "ipaJa": "[pɯᵝ]",
              "shReading": {
                "term": "布",
                "spelling": "pu",
                "ipa": "pu",
                "note": ""
              },
              "audioFile": "audio/kana/pu.mp3"
            },
            {
              "hira": "ぺ",
              "kata": "ペ",
              "romaji": "pe",
              "example": "杯",
              "phrase": "茶杯的「杯」",
              "kind": "close",
              "status": "借近音",
              "description": "上海话杯读 pe，可以借这个声音找到ぺ。嘴唇先紧贴一下，放开以后接上え。念「陪／杯」再听べ、ぺ，留意浊 b 和清 p。",
              "tip": "杯不是普通话 bēi 的双元音。在日语ぺ中，后面的え保持单一稳定的元音。",
              "ipaJa": "[pe̞]",
              "shReading": {
                "term": "杯",
                "spelling": "pe",
                "ipa": "pe",
                "note": "元音可稍开。"
              },
              "audioFile": "audio/kana/pe.mp3"
            },
            {
              "hira": "ぽ",
              "kata": "ポ",
              "romaji": "po",
              "example": "巴（po 字音）",
              "phrase": "若侬念 pa，就独立练 po",
              "kind": "adjust",
              "status": "限定 po",
              "description": "巴在上海市区字表中有 pa 和 po 等读法，只借 po 的那一种。也可以拿爸的 p，直接接第一课的お，不必勉强找一个整字。",
              "tip": "不要把包（pau，较开的 ɔ 类元音）直接等同于ぽ。小圆圈只管开头的 p，不改变后面的 o。",
              "ipaJa": "[po̞]",
              "shReading": {
                "term": "巴",
                "spelling": "po",
                "ipa": "po",
                "note": "仅限 po 字音；另有 pa。"
              },
              "audioFile": "audio/kana/po.mp3"
            }
          ],
          "drill": {
            "sequence": [
              "ぱ",
              "ぴ",
              "ぷ",
              "ぺ",
              "ぽ"
            ],
            "cue": "爸 · 比 · 布（改 u） · 杯 · 巴（po）",
            "description": "ぱ、ば交替念，ぴ、び交替念，再练ぷ、ぶ。起音不同，后面的元音和拍数一致。",
            "audioFile": "audio/rows/pa-row.mp3"
          }
        }
      ],
      "voiceContrast": {
        "title": "先听一下，清浊到底差在哪",
        "lead": "把手指轻轻放在喉咙前面，交替念下面一组。元音本身都会让声带振动，所以重点是起音；也可以用手掌感受气流。实际说话不是每个浊音都从头到尾明显振动，不要把这个小动作当成唯一判定标准。",
        "groups": [
          {
            "title": "舌背：k 与 g",
            "cue": "价（ka）和茄（ga）的感觉",
            "items": [
              {
                "kana": "か",
                "path": "audio/kana/ka.mp3",
                "label": "清音"
              },
              {
                "kana": "が",
                "path": "audio/kana/ga.mp3",
                "label": "浊音"
              }
            ]
          },
          {
            "title": "舌尖：t 与 d",
            "cue": "带（ta）与大（da）",
            "items": [
              {
                "kana": "た",
                "path": "audio/kana/ta.mp3",
                "label": "清音"
              },
              {
                "kana": "だ",
                "path": "audio/kana/da.mp3",
                "label": "浊音"
              }
            ]
          },
          {
            "title": "舌面：sh 与 j",
            "cue": "沪语西的清起音，棋的浊起音",
            "items": [
              {
                "kana": "し",
                "path": "audio/kana/shi.mp3",
                "label": "清音"
              },
              {
                "kana": "じ",
                "path": "audio/kana/ji.mp3",
                "label": "浊音"
              }
            ]
          },
          {
            "title": "双唇：h、b、p",
            "cue": "は靠 h；ば与ぱ要把双唇合一下",
            "items": [
              {
                "kana": "は",
                "path": "audio/kana/ha.mp3",
                "label": "清音 h"
              },
              {
                "kana": "ば",
                "path": "audio/kana/ba.mp3",
                "label": "浊音 b"
              },
              {
                "kana": "ぱ",
                "path": "audio/kana/pa.mp3",
                "label": "清音 p"
              }
            ]
          }
        ]
      },
      "shanghai": [
        {
          "word": "茄",
          "kana": "ガ",
          "meaning": "茄",
          "shReading": {
            "term": "茄",
            "spelling": "ga",
            "ipa": "ɡa",
            "note": "限定 ga 读法。"
          },
          "note": "限 ga 读法；不把所有茄字读法混在一起。"
        },
        {
          "word": "棋",
          "kana": "ジ",
          "meaning": "棋",
          "shReading": {
            "term": "棋",
            "spelling": "ji",
            "ipa": "d͡ʑi",
            "note": ""
          },
          "note": "借舌面浊起音；不要用ギ。"
        },
        {
          "word": "坐",
          "kana": "ズ",
          "meaning": "坐",
          "shReading": {
            "term": "坐",
            "spelling": "zu",
            "ipa": "zu",
            "note": ""
          },
          "note": "找浊 z；日语う的唇形要调整。"
        },
        {
          "word": "茶杯",
          "kana": "ゾペ",
          "meaning": "茶杯",
          "shReading": {
            "term": "茶杯",
            "spelling": "zo-pe",
            "ipa": "zo pe",
            "note": ""
          },
          "note": "先是茶的浊起音，后是杯的清 p。"
        },
        {
          "word": "排队",
          "kana": "バデ",
          "meaning": "排队",
          "shReading": {
            "term": "排队",
            "spelling": "ba-de",
            "ipa": "ba de",
            "note": ""
          },
          "note": "两个沪语音的起点都可以借；日语元音以录音为准。"
        },
        {
          "word": "大",
          "kana": "ダ",
          "meaning": "大",
          "shReading": {
            "term": "大",
            "spelling": "da",
            "ipa": "da",
            "note": ""
          },
          "note": "只取 da 字音，大另有 du 读法。"
        },
        {
          "word": "皮",
          "kana": "ビ",
          "meaning": "皮",
          "shReading": {
            "term": "皮",
            "spelling": "bi",
            "ipa": "bi",
            "note": ""
          },
          "note": "和「比」的清 p 比一比。"
        },
        {
          "word": "比",
          "kana": "ピ",
          "meaning": "比",
          "shReading": {
            "term": "比",
            "spelling": "pi",
            "ipa": "pi",
            "note": ""
          },
          "note": "沪语原本是清 p；日语ぴ也是清 p。"
        },
        {
          "word": "爸爸",
          "kana": "パパ",
          "meaning": "爸爸",
          "shReading": {
            "term": "爸爸",
            "spelling": "pa-pa",
            "ipa": "pa pa",
            "note": ""
          },
          "note": "这里是清 p，不用ババ。"
        },
        {
          "word": "婆婆",
          "kana": "ブブ",
          "meaning": "婆婆",
          "shReading": {
            "term": "婆婆",
            "spelling": "bu-bu",
            "ipa": "bu bu",
            "note": ""
          },
          "note": "借浊 b，日语う口型稍作调整。"
        },
        {
          "word": "布",
          "kana": "プ",
          "meaning": "布",
          "shReading": {
            "term": "布",
            "spelling": "pu",
            "ipa": "pu",
            "note": ""
          },
          "note": "布与婆起音的清浊不同；另外调整う。"
        },
        {
          "word": "陪",
          "kana": "ベ",
          "meaning": "陪",
          "shReading": {
            "term": "陪",
            "spelling": "be",
            "ipa": "be",
            "note": ""
          },
          "note": "和杯的 pe 相比，陪的声母是浊 b。"
        }
      ],
      "japanese": [
        {
          "id": "kagi",
          "kana": "かぎ",
          "kanji": "鍵",
          "meaning": "钥匙",
          "mnemonic": "价（ka）・g＋衣",
          "accent": [
            2
          ],
          "accentNote": "末拍高；接が时下降。",
          "audioFile": "audio/words/kagi.mp3"
        },
        {
          "id": "kage",
          "kana": "かげ",
          "kanji": "影",
          "meaning": "影子",
          "mnemonic": "价（ka）・g＋爱",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/kage.mp3"
        },
        {
          "id": "gin",
          "kana": "ぎん",
          "kanji": "銀",
          "meaning": "银",
          "mnemonic": "g＋衣・鼻音（词尾）",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/gin.mp3"
        },
        {
          "id": "zaseki",
          "kana": "ざせき",
          "kanji": "座席",
          "meaning": "座位",
          "mnemonic": "柴（za）・三（se）・ki",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/zaseki.mp3"
        },
        {
          "id": "mizu",
          "kana": "みず",
          "kanji": "水",
          "meaning": "水",
          "mnemonic": "米・坐（改 u）",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/mizu.mp3"
        },
        {
          "id": "kaze",
          "kana": "かぜ",
          "kanji": "風",
          "meaning": "风",
          "mnemonic": "价（ka）・才",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/kaze.mp3"
        },
        {
          "id": "jishin",
          "kana": "じしん",
          "kanji": "地震",
          "meaning": "地震",
          "mnemonic": "棋・西・鼻音（词尾）",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/jishin.mp3"
        },
        {
          "id": "dare",
          "kana": "だれ",
          "kanji": "誰",
          "meaning": "谁",
          "mnemonic": "大（da）・来（轻弹舌尖）",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/dare.mp3"
        },
        {
          "id": "ude",
          "kana": "うで",
          "kanji": "腕",
          "meaning": "手臂",
          "mnemonic": "乌（改 u）・袋",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/ude.mp3"
        },
        {
          "id": "hanadi",
          "kana": "はなぢ",
          "kanji": "鼻血",
          "meaning": "鼻血",
          "mnemonic": "蟹（轻 h）・奶・棋",
          "accent": [
            0
          ],
          "accentNote": "写ぢ，现代标准语的读音和じ一样。",
          "audioFile": "audio/words/hanadi.mp3"
        },
        {
          "id": "tedukuri",
          "kana": "てづくり",
          "kanji": "手作り",
          "meaning": "手工制作",
          "mnemonic": "对（te）・坐（改 u）・哥*・里（轻弹）",
          "accent": [
            2
          ],
          "accentNote": "手＋作り，中间写づ；读 zu。",
          "audioFile": "audio/words/tedukuri.mp3"
        },
        {
          "id": "ban",
          "kana": "ばん",
          "kanji": "晩",
          "meaning": "晚上",
          "mnemonic": "排（ba）・鼻音（词尾）",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/ban.mp3"
        },
        {
          "id": "hebi",
          "kana": "へび",
          "kanji": "蛇",
          "meaning": "蛇",
          "mnemonic": "海・皮",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/hebi.mp3"
        },
        {
          "id": "buta",
          "kana": "ぶた",
          "kanji": "豚",
          "meaning": "猪",
          "mnemonic": "婆（改 u）・带（ta）",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/buta.mp3"
        },
        {
          "id": "nabe",
          "kana": "なべ",
          "kanji": "鍋",
          "meaning": "锅",
          "mnemonic": "奶・陪",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/nabe.mp3"
        },
        {
          "id": "boku",
          "kana": "ぼく",
          "kanji": "僕",
          "meaning": "我（常见于男性的自称）",
          "mnemonic": "b＋お・哥*",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/boku.mp3"
        },
        {
          "id": "pan",
          "kana": "パン",
          "kanji": "パン",
          "meaning": "面包",
          "mnemonic": "爸・鼻音（词尾）",
          "accent": [
            1
          ],
          "accentNote": "写片假名；在下一课再练鼻音占一拍。",
          "audioFile": "audio/words/pan.mp3"
        },
        {
          "id": "piza",
          "kana": "ピザ",
          "kanji": "ピザ",
          "meaning": "披萨",
          "mnemonic": "比・柴（za）",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/piza.mp3"
        },
        {
          "id": "basu",
          "kana": "バス",
          "kanji": "バス",
          "meaning": "公共汽车",
          "mnemonic": "排（ba）・苏*",
          "accent": [
            1
          ],
          "accentNote": "",
          "audioFile": "audio/words/basu.mp3"
        },
        {
          "id": "posuto",
          "kana": "ポスト",
          "kanji": "ポスト",
          "meaning": "邮筒；信箱",
          "mnemonic": "p＋お・苏*・到（改 o）",
          "accent": [
            1
          ],
          "accentNote": "这里指邮筒。",
          "audioFile": "audio/words/posuto.mp3"
        }
      ],
      "wordLead": "假名上的记号放进真正的词里，就能看出用途。下面的听读例词都不需要先学促音或长音；片假名也多了几个常见的外来词。先读，再点录音，最后看日语的高低音。",
      "wordPronNote": "じ／ぢ、ず／づ在现代标准语中通常成对同音；所以听得出声音，不代表只凭发音就能判断写哪个字。例如「鼻血」写はなぢ，「手作り」写てづくり。表中的高低音为东京式基本词调，淡色が用来解释下降点。",
      "sourceNote": "本课的假名录音来自 FUN Japanese Learning（Kana Sounds 数据集），词汇录音来自 Tofugu 与 WaniKani、WEB JAPANESE BOOKS 的《Minimum Japanese》。所有录音存放在本站；授权及署名见仓库 audio/NOTICE.txt。",
      "quiz": [
        {
          "prompt": "か右上角加上两个小点以后是什么？",
          "options": [
            "が",
            "ぱ",
            "げ",
            "ぎ"
          ],
          "answer": "が",
          "explanation": "两点是浊点：か → が。"
        },
        {
          "prompt": "会讲上海话的侬，用哪个词的起音记日语じ更合适？",
          "options": [
            "棋",
            "鸡",
            "字",
            "年"
          ],
          "answer": "棋",
          "explanation": "棋的 ji 是舌面浊起音；鸡接近ち，字的 zy 不是完整的じ。"
        },
        {
          "prompt": "听一听这个音，选对假名。",
          "options": [
            "か",
            "が",
            "た",
            "だ"
          ],
          "answer": "が",
          "explanation": "录音是が，舌背浊起音 g＋a。",
          "audioFile": "audio/kana/ga.mp3"
        },
        {
          "prompt": "ぢ在现代标准日语里，通常与哪个假名同音？",
          "options": [
            "ち",
            "じ",
            "で",
            "つ"
          ],
          "answer": "じ",
          "explanation": "ぢ、じ通常同音；区别主要在拼写。"
        },
        {
          "prompt": "「手作り」的假名怎么写？",
          "options": [
            "てずくり",
            "てづくり",
            "てつくり",
            "でづくり"
          ],
          "answer": "てづくり",
          "explanation": "手（て）＋作り（つくり），组合后写づ，读 zu。"
        },
        {
          "prompt": "听录音，选出正确的假名。",
          "options": [
            "び",
            "ひ",
            "ぴ",
            "じ"
          ],
          "answer": "ぴ",
          "explanation": "听到的是清 p 加 i，即ぴ。",
          "audioFile": "audio/kana/pi.mp3"
        },
        {
          "prompt": "ぱ行的半浊音实际是哪一种起音？",
          "options": [
            "浊音 b",
            "清音 p",
            "鼻音 m",
            "浊擦音 z"
          ],
          "answer": "清音 p",
          "explanation": "「半浊点」只是记号的名称，ぱ行实际是清音 p。"
        },
        {
          "prompt": "沪语「比、皮」两个音分别可以帮助记哪组假名？",
          "options": [
            "ビ、ピ",
            "ピ、ビ",
            "ヒ、ピ",
            "ピ、ジ"
          ],
          "answer": "ピ、ビ",
          "explanation": "比是清 p，皮是浊 b；两者后面都有 i。"
        },
        {
          "prompt": "在浊点、半浊点加好之后，单个ば占几拍？",
          "options": [
            "半拍",
            "一拍",
            "两拍",
            "三拍"
          ],
          "answer": "一拍",
          "explanation": "两小点不另占时间，只改变辅音。"
        },
        {
          "prompt": "下面这个真人录音是哪一个词？",
          "options": [
            "みず（水）",
            "みす",
            "みし",
            "みじ"
          ],
          "answer": "みず（水）",
          "explanation": "みず是水，最后是ず，不是す。",
          "audioFile": "audio/words/mizu.mp3"
        },
        {
          "prompt": "「かぎ（鍵）」是2型。词末接示意助词が时怎样念？",
          "options": [
            "か高・ぎ低・が低",
            "か低・ぎ高・が低",
            "か低・ぎ高・が高"
          ],
          "answer": "か低・ぎ高・が低",
          "explanation": "二拍词的2型是尾高，词内上升，在后面的助词处下降。"
        },
        {
          "prompt": "ど的近音应怎样练习？",
          "options": [
            "把沪语豆的deu原样念过去",
            "学普通话du",
            "用だ的d起音，接日语お"
          ],
          "answer": "用だ的d起音，接日语お",
          "explanation": "找不到完全对应的沪语整字也没关系，我们已经会d与お，可以直接组合。"
        }
      ]
    },
    "06": {
      "title": "小っ和一根横线",
      "subtitle": "促音・长音・拨音的节拍",
      "metaLabel": "3 种特殊拍子",
      "headline": "声音可以停一停、拉一拉，拍子可不能丢。",
      "lead": "基本假名和带点假名认得差不多了，侬有没有发现：日语里一个很小的っ、一根横线ー，就能把意思改掉？这课先不背新的一大张表，而是练听觉和节奏。找张桌子，手指轻轻敲拍：有时一格是声音，有时一格是准备下个辅音，有时是上一个元音的继续，也可能是一拍鼻音。",
      "introTitle": "还是三个熟悉的小动作",
      "introNotes": [
        {
          "title": "一、っ：下一拍的辅音提前准备",
          "body": "小っ不是大つ，不自己念 tsu。接か、た、ぱ等塞音时先把口腔堵住并保持一拍，再放开；接さ、し等擦音时则要把摩擦声延长。并不是所有促音都是无声的停顿。"
        },
        {
          "title": "二、长音：同一个元音占两拍",
          "body": "长音不是念得更响、音调更高，而是延长元音。片假名通常写ー；平假名按词的拼写多添一个元音，如あ、い、う等。要把那一拍补足，但不必再发一个新的辅音。"
        },
        {
          "title": "三、ん：有自己的鼻音一拍",
          "body": "第四课已学过ん的位置会变。它不是把前面的元音简单拉长，也不一定是舌尖 n。这课把ん和っ、长音放一起练：比如さか、さっか、さんか，字数只差一格，嘴巴里的动作却完全不同。",
          "wide": true
        }
      ],
      "rows": [],
      "chartTitle": "先拍着桌子数三组声音",
      "chartLead": "每个方格代表日语的一拍（モーラ）。格子的宽度相同，是为了帮初学者数节奏，不是把真人录音强制切成完全等长的片段。",
      "rhythm": {
        "overview": [
          {
            "id": "saka",
            "hint": "两拍：さ后直接接か。"
          },
          {
            "id": "sakka",
            "hint": "三拍：中间提前做か的辅音闭塞。"
          },
          {
            "id": "sanka",
            "hint": "三拍：中间保持舌背鼻音，再接か。"
          }
        ],
        "sections": [
          {
            "id": "sokuon",
            "name": "促音",
            "title": "小小的っ，也要留一拍",
            "lead": "先念おと（声音），再念おっと（丈夫）。后者不是把お念长，不是在词后面加つ，而是在第二拍开始准备下一次 t 的动作，嘴巴短暂保持住，在第三拍释放。注意听整词，别把っ读成一个独立的 tsu。",
            "groups": [
              {
                "title": "先听最明显的一组：音／夫",
                "note": "从お到と，普通词直接进入下一个辅音；おっと要延长 t 前的闭塞。边听边敲二拍与三拍。",
                "items": [
                  {
                    "id": "oto",
                    "hint": "お・と，两拍"
                  },
                  {
                    "id": "otto",
                    "hint": "お・っ・と，三拍"
                  }
                ]
              },
              {
                "title": "换不同的辅音试试",
                "note": "か、た、ぱ行的促音，先准备后面那个辅音的闭塞：舌背、舌尖或双唇。し前的促音则延长摩擦声，并不是闭嘴一拍。",
                "items": [
                  {
                    "id": "gakki",
                    "hint": "が・っ・き：舌背闭塞（k）。"
                  },
                  {
                    "id": "kitte",
                    "hint": "き・っ・て：舌尖附近闭塞（t）。"
                  },
                  {
                    "id": "zasshi",
                    "hint": "ざ・っ・し：保持し的摩擦声。"
                  },
                  {
                    "id": "kippu",
                    "hint": "き・っ・ぷ：双唇闭塞（p）。"
                  }
                ]
              }
            ],
            "notes": [
              {
                "title": "借上海话的入声感觉，但不要原样照搬",
                "body": "念上海话「八」「搭」「格」时，末尾常有一个短促的收住动作。可以用它提醒自己，发日语っ时也要有准备和收住的动作。不过沪语的入声尾 q（常为喉塞式收尾）属于本音节；日语词中的促音要独立占一拍，舌头和嘴唇还要按后续音的位置准备。"
              },
              {
                "title": "して和しって并不只是音量不同",
                "body": "小っ的大小会改变词的拼写与意义。日语促音通常出现在词中；感叹词末尾也可写っ表示突然收住，那是另外的用法。入门先掌握词中促音，不要把任何短音都随便写成っ。"
              }
            ]
          },
          {
            "id": "long-vowels",
            "name": "长音",
            "title": "一根横线，把元音再留一拍",
            "lead": "侬可以用手指敲两下，嘴巴保持同一个元音。比如ビール里的ビー：开始念 bi 后，不要再合一次嘴唇发 b，后面的一拍是 i 的继续。日语里长音和短音常会区分词的意思。",
            "groups": [
              {
                "title": "ゆき vs ゆうき：少一拍，意思不一样",
                "note": "两词的基本词调也不同。先只听第一段ゆ的长度，再听整词并看高低音图。ゆう通常读作长 u；要使用日语う的唇形。",
                "items": [
                  {
                    "id": "yuki",
                    "hint": "ゆ・き，雪。"
                  },
                  {
                    "id": "yuuki",
                    "hint": "ゆ・う・き，勇气。"
                  }
                ]
              },
              {
                "title": "平假名的长音怎样写？",
                "note": "下面展示 a、i、u、e、o 的延长方法。实际词的拼写要一个一个记，不能见到相邻元音就一概判断为长音。",
                "items": [
                  {
                    "id": "obaasan",
                    "hint": "お・ば・あ・さ・ん：a 延长，五拍。"
                  },
                  {
                    "id": "kiiro",
                    "hint": "き・い・ろ：i 延长，三拍。"
                  },
                  {
                    "id": "oneesan",
                    "hint": "お・ね・え・さ・ん：e 延长，五拍。"
                  },
                  {
                    "id": "sensei",
                    "hint": "せ・ん・せ・い：せい通常为长 e。"
                  },
                  {
                    "id": "otousan",
                    "hint": "お・と・う・さ・ん：とう通常为长 o。"
                  }
                ]
              },
              {
                "title": "片假名的ー不自己发音",
                "note": "看ー前面的假名，重复的是它的元音，而不是任何固定的 a。横线有一拍，有时词里不止一根。",
                "items": [
                  {
                    "id": "biiru",
                    "hint": "ビ・ー・ル：i 延长。"
                  },
                  {
                    "id": "koohii",
                    "hint": "コ・ー・ヒ・ー：o、i 两处延长。"
                  },
                  {
                    "id": "suupaa",
                    "hint": "ス・ー・パ・ー：u、a 两处延长。"
                  }
                ]
              }
            ],
            "rules": [
              {
                "vowel": "a",
                "spell": "あ",
                "example": "おばあさん",
                "sound": "ばあ ≈ baa"
              },
              {
                "vowel": "i",
                "spell": "い",
                "example": "きいろ",
                "sound": "きい ≈ kii"
              },
              {
                "vowel": "u",
                "spell": "う",
                "example": "ゆうき",
                "sound": "ゆう ≈ yuu"
              },
              {
                "vowel": "e",
                "spell": "い ／ え",
                "example": "せんせい ／ おねえさん",
                "sound": "せい・ねえ ≈ see・nee"
              },
              {
                "vowel": "o",
                "spell": "う ／ お",
                "example": "おとうさん ／ おおきい",
                "sound": "とう・おお ≈ too・oo"
              }
            ],
            "notes": [
              {
                "title": "为什么せんせい的末尾不是普通话 ei？",
                "body": "日语不少汉语来源的词，え段后面写い，实际经常念长 e，例如せんせい、がくせい。お段后写う也常为长 o，例如おとうさん、がっこう。正式、仔细地念时也可能听见两个元音的变化；另外如「おおきい」「おねえさん」的长音保留お或え的拼写。"
              },
              {
                "title": "什么时候不能机械照这个表？",
                "body": "两个元音相邻未必就是同一长元音。例如「あお（青）」的 a 和 o 是两个不同元音；动词「おもう（思う）」的末尾う也不能只根据写法机械判成长 o。先认字，遇到新词跟可靠的整词录音。"
              },
              {
                "title": "沪语近音只是找元音",
                "body": "用上海话爱、衣、乌找发音位置，之后保持住调整好的日语元音一拍。上海话平日说话的音节长短不能直接决定日语长短音，不靠增加音量或提高音高来制造长音。"
              }
            ]
          },
          {
            "id": "nasal-rhythm",
            "name": "拨音复习",
            "title": "ん和っ都多一拍，却不是一回事",
            "lead": "回忆第四课：ん是鼻音的一拍。比较さっか和さんか，两者都是三拍，而且作家与参加的东京式基本词调都是0型。差别就在中间：小っ延长后面的辅音，ん则发鼻音。接不同声音时，鼻音的位置会跟着变。",
            "groups": [
              {
                "title": "同样三拍，中间听出区别",
                "note": "さんか中的ん在か前，舌背靠后保持鼻音；さっか的第二拍是k的闭塞，鼻子不需要发那个声音。",
                "items": [
                  {
                    "id": "sakka",
                    "hint": "第二拍是准备后面的 k。"
                  },
                  {
                    "id": "sanka",
                    "hint": "第二拍是 [ŋ] 类鼻音。"
                  }
                ]
              },
              {
                "title": "回忆两个不同位置的ん",
                "note": "ほ・ん・も・の中，ん在ま行前用双唇鼻音；き・ん・こ中，ん在か行前用舌背鼻音。它们都有独立的一拍，却不是一个固定的 n。",
                "items": [
                  {
                    "id": "honmono",
                    "hint": "ほんもの：双唇鼻音，四拍。"
                  },
                  {
                    "id": "kinko",
                    "hint": "きんこ：舌背鼻音，三拍。"
                  }
                ]
              },
              {
                "title": "混在一起也照样能数清楚",
                "note": "けっこん有促音与拨音，がっこう有促音与长音，せんせい有拨音与长音。看清楚每一个方格以后，听真人整词，再让自己的四拍节奏连起来。",
                "items": [
                  {
                    "id": "kekkon",
                    "hint": "け・っ・こ・ん，共四拍。"
                  },
                  {
                    "id": "gakkou",
                    "hint": "が・っ・こ・う，共四拍。"
                  },
                  {
                    "id": "sensei",
                    "hint": "せ・ん・せ・い，共四拍。"
                  },
                  {
                    "id": "shinkansen",
                    "hint": "し・ん・か・ん・せ・ん，共六拍。"
                  }
                ]
              }
            ],
            "notes": [
              {
                "title": "为什么沪语的「侬」不等于日语の・ん？",
                "body": "沪语侬的鼻韵尾在一个沪语音节里，不能因为用片假名约写ノン，就硬给沪语加一拍。反过来，日语ん是一个独立的节拍。这里借的是鼻音动作，不是把两套语言的节奏规定成一样。"
              }
            ]
          }
        ]
      },
      "shanghai": [
        {
          "word": "八",
          "kana": "パッ",
          "meaning": "八",
          "shReading": {
            "term": "八",
            "spelling": "paq",
            "ipa": "paʔ",
            "note": ""
          },
          "note": "近音提示：小っ仅用来提示沪语入声末尾短收；不是叫侬把「八」念成日语两拍。"
        },
        {
          "word": "搭",
          "kana": "タッ",
          "meaning": "搭",
          "shReading": {
            "term": "搭",
            "spelling": "taq",
            "ipa": "taʔ",
            "note": ""
          },
          "note": "近音提示：收住的感觉可帮助理解促音，但搭的 q 与日语た行前的促音并非同一个音。"
        },
        {
          "word": "格",
          "kana": "カッ",
          "meaning": "格",
          "shReading": {
            "term": "格",
            "spelling": "kaq",
            "ipa": "kaʔ",
            "note": ""
          },
          "note": "近音提示：实际沪语是一个音节；日语词中的っ会预备后面的辅音。"
        },
        {
          "word": "白",
          "kana": "バッ",
          "meaning": "白",
          "shReading": {
            "term": "白",
            "spelling": "baq",
            "ipa": "baʔ",
            "note": ""
          },
          "note": "近音提示：借浊 b 和短收尾来记；片假名只是粗略提示。"
        },
        {
          "word": "一",
          "kana": "イッ",
          "meaning": "一",
          "shReading": {
            "term": "一",
            "spelling": "iq",
            "ipa": "iʔ",
            "note": ""
          },
          "note": "近音提示：上海话的一在这里仍为一个音节；不要额外念出つ。"
        },
        {
          "word": "吃",
          "kana": "チッ",
          "meaning": "吃",
          "shReading": {
            "term": "吃",
            "spelling": "chiq",
            "ipa": "tɕʰiʔ",
            "note": ""
          },
          "note": "近音提示：日语チ不需要那么强的送气，有些沪语口音的元音和起音也不同；只借短收动作。"
        },
        {
          "word": "姆妈",
          "kana": "ンマ",
          "meaning": "姆妈",
          "shReading": {
            "term": "姆妈",
            "spelling": "m-ma",
            "ipa": "m̩ ma",
            "note": ""
          },
          "note": "近音提示：这里只用ンマ提醒闭双唇的鼻音动作；沪语姆本身是成音节鼻音，不是日语的む。"
        },
        {
          "word": "侬",
          "kana": "ノン",
          "meaning": "侬",
          "shReading": {
            "term": "侬",
            "spelling": "non",
            "ipa": "noŋ",
            "note": ""
          },
          "note": "近音提示：作为近音标记尚可；沪语仍是一个音节，日语ノ・ン却是两拍。"
        }
      ],
      "wordLead": "这回看到小っ、ん或长音符号，先在心里数拍，然后读整词。听录音比较，不要为了追求完全一样的拍长而把自然发音念得机械。表格里的淡色が仍是高低音的示意。",
      "wordPronNote": "这里的音高图表示抽象的词调位置。小っ的闭塞阶段不一定有声，不能要求它本身发出某个音高；长音的高低可能在同一个持续元音内部变化。词中的い、う有时会清化变弱，那和促音、长音不是一回事。",
      "sourceNote": "本课的听读均为 Tofugu 与 WaniKani、WEB JAPANESE BOOKS 的《Minimum Japanese》等公开授权真人录音。部分词沿用前几课录音；本课示意的拍子是读音教学辅助，不是实际录音的音长测量。授权及署名见仓库 audio/NOTICE.txt。",
      "japanese": [
        {
          "id": "saka",
          "kana": "さか",
          "kanji": "坂",
          "meaning": "坡、斜坡",
          "mnemonic": "啥・价（ka）",
          "accent": [
            2
          ],
          "accentNote": "此处采用常见的尾高2型，另有1型记录。",
          "audioFile": "audio/words/saka.mp3"
        },
        {
          "id": "sakka",
          "kana": "さっか",
          "kanji": "作家",
          "meaning": "作家",
          "mnemonic": "啥・k 的闭塞一拍・价（ka）",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/sakka.mp3"
        },
        {
          "id": "sanka",
          "kana": "さんか",
          "kanji": "参加",
          "meaning": "参加",
          "mnemonic": "啥・鼻音（舌背）・价（ka）",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/sanka.mp3"
        },
        {
          "id": "oto",
          "kana": "おと",
          "kanji": "音",
          "meaning": "声音",
          "mnemonic": "瓜去 k・到（改 o）",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/oto.mp3"
        },
        {
          "id": "otto",
          "kana": "おっと",
          "kanji": "夫",
          "meaning": "丈夫",
          "mnemonic": "お・t 的闭塞一拍・と",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/otto.mp3"
        },
        {
          "id": "gakki",
          "kana": "がっき",
          "kanji": "楽器",
          "meaning": "乐器",
          "mnemonic": "茄（ga）・k 的闭塞一拍・ki",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/gakki.mp3"
        },
        {
          "id": "kitte",
          "kana": "きって",
          "kanji": "切手",
          "meaning": "邮票",
          "mnemonic": "ki・t 的闭塞一拍・对（te）",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/kitte.mp3"
        },
        {
          "id": "zasshi",
          "kana": "ざっし",
          "kanji": "雑誌",
          "meaning": "杂志",
          "mnemonic": "柴（za）・延长し的摩擦・西",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/zasshi.mp3"
        },
        {
          "id": "kippu",
          "kana": "きっぷ",
          "kanji": "切符",
          "meaning": "车票、票",
          "mnemonic": "ki・p 的闭塞一拍・布*",
          "accent": [
            0
          ],
          "accentNote": "",
          "audioFile": "audio/words/kippu.mp3"
        },
        {
          "id": "yuki",
          "kana": "ゆき",
          "kanji": "雪",
          "meaning": "雪",
          "mnemonic": "yu・ki",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/yuki.mp3"
        },
        {
          "id": "yuuki",
          "kana": "ゆうき",
          "kanji": "勇気",
          "meaning": "勇气",
          "mnemonic": "yu（多留一拍 u）・ki",
          "accent": [
            1
          ],
          "accentNote": "同一个持续的长 u 内可以有音高变化。",
          "audioFile": "audio/words/yuuki.mp3",
          "longMora": [
            1
          ]
        },
        {
          "id": "obaasan",
          "kana": "おばあさん",
          "kanji": "お婆さん",
          "meaning": "奶奶、老奶奶",
          "mnemonic": "お・ba（延长 a）・さ・ん",
          "accent": [
            2
          ],
          "accentNote": "お・ば・あ・さ・ん，共五拍。",
          "audioFile": "audio/words/obaasan.mp3",
          "longMora": [
            2
          ]
        },
        {
          "id": "kiiro",
          "kana": "きいろ",
          "kanji": "黄色",
          "meaning": "黄色",
          "mnemonic": "ki（延长 i）・老（轻弹舌尖、改 o）",
          "accent": [
            0
          ],
          "accentNote": "き・い・ろ，共三拍。",
          "audioFile": "audio/words/kiiro.mp3",
          "longMora": [
            1
          ]
        },
        {
          "id": "oneesan",
          "kana": "おねえさん",
          "kanji": "お姉さん",
          "meaning": "姐姐；对年轻女性的称呼",
          "mnemonic": "お・内（延长 e）・さ・ん",
          "accent": [
            2
          ],
          "accentNote": "",
          "audioFile": "audio/words/oneesan.mp3",
          "longMora": [
            2
          ]
        },
        {
          "id": "sensei",
          "kana": "せんせい",
          "kanji": "先生",
          "meaning": "老师",
          "mnemonic": "三（se）・鼻音・せ（延长 e）",
          "accent": [
            3
          ],
          "accentNote": "せ・ん・せ・い，末尾通常为长 e。",
          "audioFile": "audio/words/sensei.mp3",
          "longMora": [
            3
          ]
        },
        {
          "id": "otousan",
          "kana": "おとうさん",
          "kanji": "お父さん",
          "meaning": "爸爸",
          "mnemonic": "お・と（延长 o）・さ・ん",
          "accent": [
            2
          ],
          "accentNote": "とう通常读长 o。",
          "audioFile": "audio/words/otousan.mp3",
          "longMora": [
            2
          ]
        },
        {
          "id": "biiru",
          "kana": "ビール",
          "kanji": "ビール",
          "meaning": "啤酒",
          "mnemonic": "皮（延长 i）・路（轻弹、改 u）",
          "accent": [
            1
          ],
          "accentNote": "ビ・ー・ル，三拍。",
          "audioFile": "audio/words/biiru.mp3",
          "longMora": [
            1
          ]
        },
        {
          "id": "koohii",
          "kana": "コーヒー",
          "kanji": "コーヒー",
          "meaning": "咖啡",
          "mnemonic": "瓜（延长 o）・hi（延长 i）",
          "accent": [
            3
          ],
          "accentNote": "两根ー，各占一拍。",
          "audioFile": "audio/words/koohii.mp3",
          "longMora": [
            1,
            3
          ]
        },
        {
          "id": "suupaa",
          "kana": "スーパー",
          "kanji": "スーパー",
          "meaning": "超市",
          "mnemonic": "苏*（延长 u）・爸（延长 a）",
          "accent": [
            1
          ],
          "accentNote": "两根ー，共四拍。",
          "audioFile": "audio/words/suupaa.mp3",
          "longMora": [
            1,
            3
          ]
        },
        {
          "id": "honmono",
          "kana": "ほんもの",
          "kanji": "本物",
          "meaning": "真品、真的东西",
          "mnemonic": "ほ・闭唇鼻音・も・の",
          "accent": [
            0
          ],
          "accentNote": "复习第四课的ん。",
          "audioFile": "audio/words/honmono.mp3"
        },
        {
          "id": "kinko",
          "kana": "きんこ",
          "kanji": "金庫",
          "meaning": "保险箱",
          "mnemonic": "ki・舌背鼻音・瓜",
          "accent": [
            1
          ],
          "accentNote": "复习第四课的ん。",
          "audioFile": "audio/words/kinko.mp3"
        },
        {
          "id": "kekkon",
          "kana": "けっこん",
          "kanji": "結婚",
          "meaning": "结婚",
          "mnemonic": "盖・k 的闭塞一拍・瓜・鼻音（词尾）",
          "accent": [
            0
          ],
          "accentNote": "促音与拨音分别占一拍。",
          "audioFile": "audio/words/kekkon.mp3"
        },
        {
          "id": "gakkou",
          "kana": "がっこう",
          "kanji": "学校",
          "meaning": "学校",
          "mnemonic": "茄・k 的闭塞一拍・こ（延长 o）",
          "accent": [
            0
          ],
          "accentNote": "促音加长音，共四拍。",
          "audioFile": "audio/words/gakkou.mp3",
          "longMora": [
            3
          ]
        },
        {
          "id": "shinkansen",
          "kana": "しんかんせん",
          "kanji": "新幹線",
          "meaning": "新干线",
          "mnemonic": "し・鼻音・か・鼻音・せ・鼻音",
          "accent": [
            3
          ],
          "accentNote": "三个ん都占一拍，位置可变化。",
          "audioFile": "audio/words/shinkansen.mp3"
        }
      ],
      "quiz": [
        {
          "prompt": "「さっか（作家）」占几拍？",
          "options": [
            "两拍",
            "三拍",
            "四拍"
          ],
          "answer": "三拍",
          "explanation": "さ・っ・か，每格一拍。小っ不是另念つ。"
        },
        {
          "prompt": "听真人录音，选择对应的词。",
          "options": [
            "さか（坂）",
            "さっか（作家）",
            "さんか（参加）"
          ],
          "answer": "さんか（参加）",
          "explanation": "这里中间听得到鼻音，さんか；不是辅音闭塞。",
          "audioFile": "audio/words/sanka.mp3"
        },
        {
          "prompt": "听一听，录音是哪一个？",
          "options": [
            "おと（音）",
            "おっと（夫）",
            "おおと"
          ],
          "answer": "おっと（夫）",
          "explanation": "中间的t闭塞有促音的一拍，念お・っ・と。",
          "audioFile": "audio/words/otto.mp3"
        },
        {
          "prompt": "「ざっし（雑誌）」里的小っ要怎么发？",
          "options": [
            "单独念成つ",
            "强行闭住喉咙一拍",
            "在し前延长摩擦声"
          ],
          "answer": "在し前延长摩擦声",
          "explanation": "接擦音的促音会保持摩擦，而不是所有情况都完全无声。"
        },
        {
          "prompt": "上海话「八」的 paq 和日语词中的ぱっ有什么关系？",
          "options": [
            "完全一样，都占两拍",
            "只能借短收动作，沪语的入声尾属于本音节",
            "沪语八应该把末尾念成tsu"
          ],
          "answer": "只能借短收动作，沪语的入声尾属于本音节",
          "explanation": "入声尾不是日语促音独立的一拍；日语还需要准备后续辅音。"
        },
        {
          "prompt": "听录音，选正确的拼写。",
          "options": [
            "ゆき（雪）",
            "ゆうき（勇気）",
            "ゆっき"
          ],
          "answer": "ゆうき（勇気）",
          "explanation": "ゆう的u比ゆ多占一拍，ゆ・う・き。",
          "audioFile": "audio/words/yuuki.mp3"
        },
        {
          "prompt": "「せんせい」的末尾せい一般怎样读？",
          "options": [
            "接日语的长e",
            "长i",
            "把せ读两次"
          ],
          "answer": "接日语的长e",
          "explanation": "常用读法是一个持续的e，占せ・い两个拍子。"
        },
        {
          "prompt": "尾巴的「ー」怎样念？",
          "options": [
            "固定念a",
            "延长前一个元音一拍",
            "没有声音也不占拍"
          ],
          "answer": "延长前一个元音一拍",
          "explanation": "ビール中延长i，コーヒー中分别延长o与i。"
        },
        {
          "prompt": "「けっこん（結婚）」一共几拍？",
          "options": [
            "3",
            "4",
            "5"
          ],
          "answer": "4",
          "explanation": "け・っ・こ・ん，促音和拨音都各占一拍。"
        },
        {
          "prompt": "「がっこう（学校）」里面两个特殊拍分别是哪两个？",
          "options": [
            "っ和う（长o）",
            "っ和ん",
            "が和こ"
          ],
          "answer": "っ和う（长o）",
          "explanation": "が・っ・こ・う：中间是促音，最后的う延长こ的o。"
        },
        {
          "prompt": "「きんこ（金庫）」的ん该怎么发？",
          "options": [
            "像普通话恩，多加一个元音",
            "提前做か行的舌背鼻音位置，留一拍",
            "跟着き把元音拉长"
          ],
          "answer": "提前做か行的舌背鼻音位置，留一拍",
          "explanation": "か行前的ん常是舌背鼻音，仍然作为独立的一拍。"
        },
        {
          "prompt": "「コーヒー」有几拍？",
          "options": [
            "2",
            "3",
            "4"
          ],
          "answer": "4",
          "explanation": "コ・ー・ヒ・ー，两根横线各占一拍。"
        }
      ]
    }
  },
  "edition": "真人录音版 · 六课",
  "toneGuide": {
    "examples": [
      {
        "kanji": "顔",
        "kana": "かお",
        "accent": 0,
        "meaning": "脸"
      },
      {
        "kanji": "愛",
        "kana": "あい",
        "accent": 1,
        "meaning": "爱"
      },
      {
        "kanji": "家",
        "kana": "いえ",
        "accent": 2,
        "meaning": "家"
      }
    ]
  }
};
