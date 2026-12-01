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
      "available": false
    },
    {
      "id": "06",
      "title": "小っ和一根横线",
      "subtitle": "促音・长音・拨音的节拍",
      "available": false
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
    }
  },
  "edition": "发音校订版",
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
