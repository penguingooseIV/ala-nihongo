/*
 * 阿拉の日本語 / 课文数据
 * 发音校订版：以市区中派为查音基准，指定词境和读法，不同代际有差异。
 * shReading 为沪语原音与参考调；accent 为日语东京式下降点（0 表示无下降点）。
 * 方言字音、词调仅依据所列词典；未将近音假名当作音标，也未假定所有词组机械变调。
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
          "intro": "五个元音是后面学习的基础。先学嘴巴与舌头的形状，另外认一认沪语原字的单读调。日语元音不自带沪语声调。",
          "sounds": [
            {
              "hira": "あ",
              "kata": "ア",
              "romaji": "a",
              "example": "阿",
              "phrase": "借阿的不带入声读法；也可自然发出「啊」的声音",
              "status": "取舒声近音",
              "kind": "close",
              "description": "嘴巴自然张开，发一个清楚的 a。借沪语阿的舒声读法来记最方便。这里单学日语的一拍，不需要学着沪语字调把它特别念成高降。",
              "tip": "「阿」还可读短促的 aq；阿姨等词中也有不同读法。「啊」作为感叹或语气词没有固定声调。不要拿阿姨整词当成日语「あい」。",
              "ipaJa": "[a]",
              "shReading": {
                "term": "阿",
                "spelling": "¹a",
                "ipa": "a",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "这里只取没有喉塞尾的读法；另有 aq（阴入）等读法。",
                "source": "https://en.wiktionary.org/wiki/%E9%98%BF"
              },
              "chartExample": "阿（a 读法）"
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
              "tip": "沪语衣单念有自己的高降调，日语い本身不规定词的高低音。",
              "ipaJa": "[i]",
              "shReading": {
                "term": "衣",
                "spelling": "¹i",
                "ipa": "i",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E8%A1%A3"
              }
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
                "spelling": "¹u",
                "ipa": "u",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E7%83%8F"
              }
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
              "tip": "沪语不同口音的 e/ɛ 有差别，爱单念的升调也不必带进日语。",
              "ipaJa": "[e̞]",
              "shReading": {
                "term": "爱",
                "spelling": "⁵e",
                "ipa": "e",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "实际元音可能稍开。",
                "source": "https://en.wiktionary.org/wiki/%E6%84%9B"
              }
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
                "spelling": "¹ko",
                "ipa": "ko",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "这里使用西瓜里的 ko 读法；字表也收 kua。",
                "source": "https://en.wiktionary.org/wiki/%E7%93%9C"
              },
              "chartExample": "瓜去 k"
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
            "description": "慢慢念一遍，再稍微快一点。注意是五个独立的声音，每个各一拍。"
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
              "tip": "「加」确实有 ka，也有 cia 一类的读法，不能见到加就当成カ。「价」这里也限定价钿里的读法；它的语调不等于日语的か。",
              "ipaJa": "[ka]",
              "shReading": {
                "term": "价",
                "spelling": "⁵ka",
                "ipa": "ka",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "取「价钿」里的 ka；另有 cia 读法。",
                "source": "https://en.wiktionary.org/wiki/%E5%83%B9"
              }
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
              "shReading": null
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
              "tip": "「哥哥」作为沪语整词有连读调，不等于日语的「くく」；く也没有固定的高低音。",
              "ipaJa": "[kɯᵝ]",
              "shReading": {
                "term": "哥",
                "spelling": "¹ku",
                "ipa": "ku",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E5%93%A5"
              }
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
                "spelling": "⁵ke",
                "ipa": "ke",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "有些口音的 e 更接近 ɛ。",
                "source": "https://en.wiktionary.org/wiki/%E8%93%8B"
              }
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
                "spelling": "¹ko",
                "ipa": "ko",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "这里使用西瓜里的 ko 读法；字表也收 kua。",
                "source": "https://en.wiktionary.org/wiki/%E7%93%9C"
              }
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
            "description": "把每个元音前都加上同一个 k。特别留心き：只换元音，不换成鸡的声母。"
          }
        }
      ],
      "shanghai": [
        {
          "word": "阿",
          "kana": "ア",
          "meaning": "词头阿；a 的舒声读法",
          "shReading": {
            "term": "阿",
            "spelling": "¹a",
            "ipa": "a",
            "tone": "53",
            "toneLabel": "单字参考调",
            "toneDetail": "阴平 · 高降",
            "note": "这里只取没有喉塞尾的读法；另有 aq（阴入）等读法。",
            "source": "https://en.wiktionary.org/wiki/%E9%98%BF"
          },
          "note": "另有 aq 入声等读法；原来用阿姨直接对应アイ不妥。"
        },
        {
          "word": "哥哥",
          "kana": "クク",
          "meaning": "哥哥",
          "shReading": {
            "term": "哥哥",
            "spelling": "¹ku-ku",
            "ipa": "ku ku",
            "tone": "55 · 21",
            "toneLabel": "连读参考调",
            "toneDetail": "前高平，后降",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E5%93%A5%E5%93%A5"
          },
          "note": "沪语词读高平接降调。日语くく用日语自己的重音、う口型。"
        },
        {
          "word": "爱",
          "kana": "エ",
          "meaning": "爱、喜欢",
          "shReading": {
            "term": "爱",
            "spelling": "⁵e",
            "ipa": "e",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "实际元音可能稍开。",
            "source": "https://en.wiktionary.org/wiki/%E6%84%9B"
          },
          "note": "e 类元音，不读普通话 ài。"
        },
        {
          "word": "挂",
          "kana": "コ",
          "meaning": "悬挂（ko 读法）",
          "shReading": {
            "term": "挂",
            "spelling": "⁵ko",
            "ipa": "ko",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "这里只取 ko 读法。",
            "source": "https://en.wiktionary.org/wiki/%E6%8E%9B"
          },
          "note": "只取 ko 的读法；注意沪语字调另有升降。"
        },
        {
          "word": "价",
          "kana": "カ",
          "meaning": "价钿的价",
          "shReading": {
            "term": "价",
            "spelling": "⁵ka",
            "ipa": "ka",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "取「价钿」里的 ka；另有 cia 读法。",
            "source": "https://en.wiktionary.org/wiki/%E5%83%B9"
          },
          "note": "价钿整词的参考调是 33 · 44，不是把两个字拆开各念本调。"
        },
        {
          "word": "盖",
          "kana": "ケ",
          "meaning": "盖子、盖上",
          "shReading": {
            "term": "盖",
            "spelling": "⁵ke",
            "ipa": "ke",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "有些口音的 e 更接近 ɛ。",
            "source": "https://en.wiktionary.org/wiki/%E8%93%8B"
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
          "accentSource": "https://www.gavo.t.u-tokyo.ac.jp/~mine/OJAD/NHK_accent_dic.pdf#page=4",
          "accentNote": "",
          "speakText": "愛"
        },
        {
          "kana": "いえ",
          "kanji": "家",
          "meaning": "家",
          "mnemonic": "衣・爱",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E5%AE%B6",
          "accentNote": "",
          "speakText": "家"
        },
        {
          "kana": "あお",
          "kanji": "青",
          "meaning": "蓝、青色",
          "mnemonic": "阿(a)・瓜去k",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E9%9D%92",
          "accentNote": "",
          "speakText": "青"
        },
        {
          "kana": "かお",
          "kanji": "顔",
          "meaning": "脸",
          "mnemonic": "价(ka)・瓜去k",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E9%A1%94",
          "accentNote": "",
          "speakText": "顔"
        },
        {
          "kana": "くく",
          "kanji": "九九",
          "meaning": "九九乘法表",
          "mnemonic": "哥*・哥*",
          "accent": [
            1,
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E4%B9%9D%E4%B9%9D",
          "accentNote": "辞书收两种调型。",
          "speakText": "九九"
        },
        {
          "kana": "こえ",
          "kanji": "声",
          "meaning": "声音",
          "mnemonic": "瓜・爱",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E5%A3%B0",
          "accentNote": "",
          "speakText": "声"
        },
        {
          "kana": "いけ",
          "kanji": "池",
          "meaning": "池塘",
          "mnemonic": "衣・盖",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%B1%A0",
          "accentNote": "",
          "speakText": "池"
        },
        {
          "kana": "えき",
          "kanji": "駅",
          "meaning": "车站",
          "mnemonic": "爱・ki（单练）",
          "accent": [
            1
          ],
          "accentSource": "https://www.irodori.jpf.go.jp/assets/data/wordlist_X.pdf#page=44",
          "accentNote": "",
          "speakText": "駅"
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
          "explanation": "上海话爱取 e 类元音，单字调 34 不带入日语。"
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
          "prompt": "「哥哥」的常见连读参考调是什么？",
          "options": [
            "53 · 53",
            "55 · 21",
            "34 · 34"
          ],
          "answer": "55 · 21",
          "explanation": "沪语两个哥连成一个词时有变调，不是把两个单字调都念成 53。"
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
      "sources": [
        {
          "title": "吴语学堂（上海中派）：音系、拼音及调类",
          "url": "https://github.com/NGLI/rime-wugniu_zaonhe/wiki/%E9%9F%B3%E7%B3%BB%E5%8F%8A%E6%8B%BC%E9%9F%B3%E6%96%B9%E6%A1%88#%E4%B8%8A%E6%B5%B7%E4%B8%AD%E6%B4%BE",
          "note": "按一套市区中派记法列单字调；拼音数字 1、5、6、7、8 是调类编码。按惯例把短的阴入高调写作 55。"
        },
        {
          "title": "吴语学堂：上海（中派）字词表",
          "url": "https://github.com/NGLI/rime-wugniu_zaonhe/blob/master/wugniu_zaonhe.dict.yaml",
          "note": "与词条交叉核对指定字音及常见文白异读；字表本身不提供完整的连读调。"
        },
        {
          "title": "吴语学堂：沪语查音",
          "url": "https://www.wugniu.com/",
          "note": "可查不同方言点的单字读音。"
        },
        {
          "title": "Chen 与 Gussenhoven：Shanghai Chinese（2015）",
          "url": "https://doi.org/10.1017/S0025100315000043",
          "note": "中派实录音系与变调研究；声调的具体高度会因说话人、连读单位而变。"
        },
        {
          "title": "吴语协会：中派、新派音系比较",
          "url": "https://www.wu-chinese.com/romanization/shanghai.html",
          "note": "不要让单个口音代表所有上海话。"
        },
        {
          "title": "东京外国语大学：日语高低音基础",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-08-01.php",
          "note": "高低音、下降点与平板／头高／中高／尾高，例词可对照练习。"
        },
        {
          "title": "日本国际交流基金《いろどり》词汇表",
          "url": "https://www.irodori.jpf.go.jp/resources.html",
          "note": "入门词表具有标准语调型和官方配套音频；本教材只参考事实性读音与调型，不转载音频。"
        },
        {
          "title": "东京外国语大学：元音",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-07-01.php",
          "note": "う的唇形与常见圆唇 u 有不同。"
        },
        {
          "title": "东京外国语大学：日语母音的无声化",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-03-01.php",
          "note": "い、う的声带振动有时消失，书写、词义和拍子不因此改变。"
        },
        {
          "title": "日语东京式调型参照：OJAD",
          "url": "https://gavo.t.u-tokyo.ac.jp/ojad/",
          "note": "用正式词典核对；词条旁另列相应查证链接。"
        },
        {
          "title": "NHK 发音重音词典改版说明",
          "url": "https://www.gavo.t.u-tokyo.ac.jp/~mine/OJAD/NHK_accent_dic.pdf#page=4",
          "note": "例示「愛」的头高读音。"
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
          "title": "三、发音与高低音分开学",
          "body": "沪语的字有单字调，词连起来又可能变调；日语则有词的高低音。例字的单字调写在发音卡里，真正的日语词另外画高低音图。别把一个沪语字的升降调带给一个日语假名。",
          "wide": true
        }
      ],
      "extraLookups": [
        [
          "阿哥",
          "https://en.wiktionary.org/wiki/%E9%98%BF%E5%93%A5"
        ],
        [
          "价钿",
          "https://en.wiktionary.org/wiki/%E5%83%B9%E9%88%BF"
        ],
        [
          "啊（语气词）",
          "https://en.wiktionary.org/wiki/%E5%95%8A"
        ],
        [
          "加（异读）",
          "https://en.wiktionary.org/wiki/%E5%8A%A0"
        ]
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
          "body": "先念沪语啥和西，找 s 与舌面擦音的区别。之后只借起音和元音，不把每个沪语字的本调直接给日语。"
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
              "tip": "啥单念的参考调是阴去 34，放在问句里还会变。日语さ不继承这个升调。",
              "ipaJa": "[sa]",
              "shReading": {
                "term": "啥",
                "spelling": "⁵sa",
                "ipa": "sa",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E5%95%A5"
              }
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
                "spelling": "¹shi",
                "ipa": "ɕi",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "取不分尖团的常见市区读法；部分口音另有差异。",
                "source": "https://en.wiktionary.org/wiki/%E8%A5%BF"
              }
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
                "spelling": "¹su",
                "ipa": "su",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E8%98%87"
              }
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
              "tip": "上海话三单字高降，日语せ是一拍，不自带这个调。不要为了发出某个固定的 e 而纠正家里的沪语。",
              "ipaJa": "[se̞]",
              "shReading": {
                "term": "三",
                "spelling": "¹se",
                "ipa": "se",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "部分口音元音更开，接近 ɛ。",
                "source": "https://en.wiktionary.org/wiki/%E4%B8%89"
              }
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
                "spelling": "¹so",
                "ipa": "so",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "限定「沙子」「沙发」的 so 读法；另有 sa。",
                "source": "https://en.wiktionary.org/wiki/%E6%B2%99"
              },
              "chartExample": "沙（so）"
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
            "description": "先照沪语例字找声音，然后再念日语。特别比较「す」和「そ」的口型。"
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
              "description": "上海话带可读 ta，海带的词条正好记录了这个读法。舌尖轻碰上牙后面，放开接 a。",
              "tip": "带还有 te 的读法，因此这里限定 ta。别加上普通话 dài 的尾音。",
              "ipaJa": "[ta]",
              "shReading": {
                "term": "带",
                "spelling": "⁵ta",
                "ipa": "ta",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "选「海带」里有资料支持的 ta 读法；字表另有 te。",
                "source": "https://en.wiktionary.org/wiki/%E5%B8%B6"
              },
              "chartExample": "带（ta）"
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
                "spelling": "¹ci",
                "ipa": "tɕi",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E9%9B%9E"
              }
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
              "tip": "つ不是两个音节 t-su，也不是普通话 tu；别把做的升调当作つ的固定音调。",
              "ipaJa": "[tsɯᵝ]",
              "shReading": {
                "term": "做",
                "spelling": "⁵tsu",
                "ipa": "tsu",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E5%81%9A"
              }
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
              "tip": "沪语这一个字的声调与日语词无关，也不能按普通话 duì 念。",
              "ipaJa": "[te̞]",
              "shReading": {
                "term": "对",
                "spelling": "⁵te",
                "ipa": "te",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E5%B0%8D"
              }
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
                "spelling": "⁵tau",
                "ipa": "tɔ",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "韵母 ɔ 比日语 お 更开；不是完全同音。",
                "source": "https://en.wiktionary.org/wiki/%E5%88%B0"
              }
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
            "description": "念一遍，再单独比较 き・ち 和 す・つ。动作不同，不能只看罗马字去猜。"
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
            "spelling": "¹shi-ko",
            "ipa": "ɕi ko",
            "tone": "55 · 21",
            "toneLabel": "连读参考调",
            "toneDetail": "前高平，后降",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E8%A5%BF%E7%93%9C"
          },
          "note": "两个字不能分别照 53、53 念；连读有自己的调型。"
        },
        {
          "word": "做啥",
          "kana": "ツサ",
          "meaning": "做什么；为什么",
          "shReading": {
            "term": "做啥",
            "spelling": "⁵tsu-sa",
            "ipa": "tsu sa",
            "tone": "33 · 44",
            "toneLabel": "连读参考调",
            "toneDetail": "前中平，后较高平",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E5%81%9A%E5%95%A5"
          },
          "note": "词条所列一种连读，问句的语气还会改变音高；ツ要改 u 口型。"
        },
        {
          "word": "三",
          "kana": "セ",
          "meaning": "数字三",
          "shReading": {
            "term": "三",
            "spelling": "¹se",
            "ipa": "se",
            "tone": "53",
            "toneLabel": "单字参考调",
            "toneDetail": "阴平 · 高降",
            "note": "部分口音元音更开，接近 ɛ。",
            "source": "https://en.wiktionary.org/wiki/%E4%B8%89"
          },
          "note": "比日语せ稍开也是正常沪语口音。"
        },
        {
          "word": "啥",
          "kana": "サ",
          "meaning": "什么",
          "shReading": {
            "term": "啥",
            "spelling": "⁵sa",
            "ipa": "sa",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E5%95%A5"
          },
          "note": "留意啥单字是阴去 34，并非普通话三声。"
        },
        {
          "word": "鸡",
          "kana": "チ",
          "meaning": "鸡",
          "shReading": {
            "term": "鸡",
            "spelling": "¹ci",
            "ipa": "tɕi",
            "tone": "53",
            "toneLabel": "单字参考调",
            "toneDetail": "阴平 · 高降",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E9%9B%9E"
          },
          "note": "沪语 ci 是较好的ち近音；不是き。"
        },
        {
          "word": "带",
          "kana": "タ",
          "meaning": "海带的带（ta）",
          "shReading": {
            "term": "带",
            "spelling": "⁵ta",
            "ipa": "ta",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "选「海带」里有资料支持的 ta 读法；字表另有 te。",
            "source": "https://en.wiktionary.org/wiki/%E5%B8%B6"
          },
          "note": "有 ta / te 两种字音，本卡按海带取 ta。"
        },
        {
          "word": "对",
          "kana": "テ",
          "meaning": "正确、对的",
          "shReading": {
            "term": "对",
            "spelling": "⁵te",
            "ipa": "te",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E5%B0%8D"
          },
          "note": "没有普通话 duì 的复合韵母。"
        },
        {
          "word": "沙",
          "kana": "ソ",
          "meaning": "沙子、沙发的沙（so）",
          "shReading": {
            "term": "沙",
            "spelling": "¹so",
            "ipa": "so",
            "tone": "53",
            "toneLabel": "单字参考调",
            "toneDetail": "阴平 · 高降",
            "note": "限定「沙子」「沙发」的 so 读法；另有 sa。",
            "source": "https://en.wiktionary.org/wiki/%E6%B2%99"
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
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%81%8B%E3%81%95",
          "accentNote": "",
          "speakText": "傘"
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
          "accentSource": "https://en.wiktionary.org/wiki/%E5%AF%BF%E5%8F%B8",
          "accentNote": "常用②，日本国际交流基金教材标②；亦有①。",
          "speakText": "寿司"
        },
        {
          "kana": "さけ",
          "kanji": "酒",
          "meaning": "酒",
          "mnemonic": "啥・盖",
          "accent": [
            0
          ],
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%81%95%E3%81%91",
          "accentNote": "",
          "speakText": "酒"
        },
        {
          "kana": "した",
          "kanji": "下",
          "meaning": "下面",
          "mnemonic": "西・带(ta)",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E4%B8%8B",
          "accentNote": "这里为独立的「下面」；有修饰成分时也会用②。",
          "speakText": "した"
        },
        {
          "kana": "そと",
          "kanji": "外",
          "meaning": "外面",
          "mnemonic": "沙(so)・到（调o）",
          "accent": [
            1
          ],
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%81%9D%E3%81%A8",
          "accentNote": "",
          "speakText": "外"
        },
        {
          "kana": "たこ",
          "kanji": "蛸",
          "meaning": "章鱼",
          "mnemonic": "带(ta)・瓜",
          "accent": [
            1
          ],
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%81%9F%E3%81%93",
          "accentNote": "",
          "speakText": "たこ"
        },
        {
          "kana": "くつ",
          "kanji": "靴",
          "meaning": "鞋子",
          "mnemonic": "哥*・做*",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E9%9D%B4",
          "accentNote": "",
          "speakText": "靴"
        },
        {
          "kana": "つくえ",
          "kanji": "机",
          "meaning": "桌子",
          "mnemonic": "做*・哥*・爱",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%9C%BA",
          "accentNote": "",
          "speakText": "机"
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
          "accentSource": "https://en.wiktionary.org/wiki/%E6%98%8E%E6%97%A5",
          "accentNote": "名词③；作时间副词常⓪。",
          "speakText": "あした",
          "accentLabels": [
            "名词",
            "时间副词"
          ]
        },
        {
          "kana": "ちかてつ",
          "kanji": "地下鉄",
          "meaning": "地铁",
          "mnemonic": "鸡・价(ka)・对・做*",
          "accent": [
            0
          ],
          "accentSource": "https://www.irodori.jpf.go.jp/assets/data/wordlist_X.pdf#page=44",
          "accentNote": "",
          "speakText": "地下鉄"
        },
        {
          "kana": "せかい",
          "kanji": "世界",
          "meaning": "世界",
          "mnemonic": "三・价(ka)・衣",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E4%B8%96%E7%95%8C",
          "accentNote": "",
          "speakText": "世界"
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
          "explanation": "啥读 sa；单字调另算，不能带入日语。"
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
          "prompt": "「西瓜」在本教材采用的沪语连读调是？",
          "options": [
            "53 · 53",
            "55 · 21",
            "23 · 34"
          ],
          "answer": "55 · 21",
          "explanation": "西、瓜不能孤立地照单读各念一个高降调；常见词调为 55 · 21。"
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
      ],
      "sources": [
        {
          "title": "吴语学堂（上海中派）：音系、拼音及调类",
          "url": "https://github.com/NGLI/rime-wugniu_zaonhe/wiki/%E9%9F%B3%E7%B3%BB%E5%8F%8A%E6%8B%BC%E9%9F%B3%E6%96%B9%E6%A1%88#%E4%B8%8A%E6%B5%B7%E4%B8%AD%E6%B4%BE",
          "note": "按一套市区中派记法列单字调；拼音数字 1、5、6、7、8 是调类编码。按惯例把短的阴入高调写作 55。"
        },
        {
          "title": "吴语学堂：上海（中派）字词表",
          "url": "https://github.com/NGLI/rime-wugniu_zaonhe/blob/master/wugniu_zaonhe.dict.yaml",
          "note": "与词条交叉核对指定字音及常见文白异读；字表本身不提供完整的连读调。"
        },
        {
          "title": "吴语学堂：沪语查音",
          "url": "https://www.wugniu.com/",
          "note": "可查不同方言点的单字读音。"
        },
        {
          "title": "Chen 与 Gussenhoven：Shanghai Chinese（2015）",
          "url": "https://doi.org/10.1017/S0025100315000043",
          "note": "中派实录音系与变调研究；声调的具体高度会因说话人、连读单位而变。"
        },
        {
          "title": "吴语协会：中派、新派音系比较",
          "url": "https://www.wu-chinese.com/romanization/shanghai.html",
          "note": "不要让单个口音代表所有上海话。"
        },
        {
          "title": "东京外国语大学：日语高低音基础",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-08-01.php",
          "note": "高低音、下降点与平板／头高／中高／尾高，例词可对照练习。"
        },
        {
          "title": "日本国际交流基金《いろどり》词汇表",
          "url": "https://www.irodori.jpf.go.jp/resources.html",
          "note": "入门词表具有标准语调型和官方配套音频；本教材只参考事实性读音与调型，不转载音频。"
        },
        {
          "title": "东京外国语大学：元音",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-07-01.php",
          "note": "う的唇形与常见圆唇 u 有不同。"
        },
        {
          "title": "东京外国语大学：日语母音的无声化",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-03-01.php",
          "note": "い、う的声带振动有时消失，书写、词义和拍子不因此改变。"
        },
        {
          "title": "日语东京式调型参照：OJAD",
          "url": "https://gavo.t.u-tokyo.ac.jp/ojad/",
          "note": "用正式词典核对；词条旁另列相应查证链接。"
        },
        {
          "title": "东京外国语大学：つ的发音",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-01-01.php",
          "note": "区分 t 与 ts 的动作。"
        },
        {
          "title": "东京外国语大学：し",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-04-01.php",
          "note": "舌面擦音。"
        }
      ],
      "extraLookups": [
        [
          "沙子",
          "https://en.wiktionary.org/wiki/%E6%B2%99%E5%AD%90"
        ],
        [
          "沙发",
          "https://en.wiktionary.org/wiki/%E6%B2%99%E7%99%BC"
        ],
        [
          "水",
          "https://en.wiktionary.org/wiki/%E6%B0%B4"
        ],
        [
          "手",
          "https://en.wiktionary.org/wiki/%E6%89%8B"
        ]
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
              "tip": "这里借单字音，不是把牛奶整词的连读调给日语な。",
              "ipaJa": "[na]",
              "shReading": {
                "term": "奶",
                "spelling": "⁶na",
                "ipa": "na",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "取牛奶的奶；并不取其他文白读法。",
                "source": "https://en.wiktionary.org/wiki/%E5%A5%B6"
              }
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
                "spelling": "⁶gni",
                "ipa": "n̠ʲi",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E5%B9%B4"
              }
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
              "tip": "日语ぬ不用滑到 o，也不需要拖成两拍。糯的声调类别由所引糯米词条确认，连读与单念不同。",
              "ipaJa": "[nɯᵝ]",
              "shReading": {
                "term": "糯",
                "spelling": "⁶nu",
                "ipa": "nu",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "来自「糯米」词条的首字读法及声调类别。",
                "source": "https://en.wiktionary.org/wiki/%E7%B3%AF%E7%B1%B3"
              }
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
                "spelling": "⁶ne",
                "ipa": "ne",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E5%85%A7"
              }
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
                "spelling": "⁶no",
                "ipa": "no",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "另一读法为 na。",
                "source": "https://en.wiktionary.org/wiki/%E6%8C%AA"
              },
              "chartExample": "挪（no）"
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
            "description": "让鼻音只在开头出现，然后接元音；暂时不念带鼻尾的整个侬。"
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
                "spelling": "⁵ha",
                "ipa": "ha",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E8%9F%B9"
              }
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
              "shReading": null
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
                "spelling": "⁵fu",
                "ipa": "fu",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E4%BB%98"
              }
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
              "tip": "不读普通话 hǎi，也不把海的升调搬来。へ作方向助词时写へ、读え。",
              "ipaJa": "[he̞]",
              "shReading": {
                "term": "海",
                "spelling": "⁵he",
                "ipa": "he",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E6%B5%B7"
              }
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
                "spelling": "¹ho",
                "ipa": "ho",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "另有 hua 读法。",
                "source": "https://en.wiktionary.org/wiki/%E8%8A%B1"
              },
              "chartExample": "花（ho）"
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
            "description": "轻轻呼气。注意ひ是舌面的细气声，ふ是双唇吹气，两者都不是只换元音那么简单。"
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
            "spelling": "⁵he-ta",
            "ipa": "he ta",
            "tone": "33 · 44",
            "toneLabel": "连读参考调",
            "toneDetail": "前中平，后较高平",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E6%B5%B7%E5%B8%B6"
          },
          "note": "核对的是整个海带，不猜带的多音读法。"
        },
        {
          "word": "年",
          "kana": "ニ",
          "meaning": "年、年份",
          "shReading": {
            "term": "年",
            "spelling": "⁶gni",
            "ipa": "n̠ʲi",
            "tone": "23",
            "toneLabel": "单字参考调",
            "toneDetail": "阳舒 · 低升",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E5%B9%B4"
          },
          "note": "gni 表示舌面鼻音，不是两个分开的 g 和 n。"
        },
        {
          "word": "年糕",
          "kana": "ニコ",
          "meaning": "年糕",
          "shReading": {
            "term": "年糕",
            "spelling": "⁶gni-kau",
            "ipa": "n̠ʲi kɔ",
            "tone": "22 · 44",
            "toneLabel": "连读参考调",
            "toneDetail": "前较低平，后较高平",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E5%B9%B4%E7%B3%95"
          },
          "note": "糕实际是 kɔ，比日语コ更开；片假名这里只近似。"
        },
        {
          "word": "奶",
          "kana": "ナ",
          "meaning": "奶、牛奶的奶",
          "shReading": {
            "term": "奶",
            "spelling": "⁶na",
            "ipa": "na",
            "tone": "23",
            "toneLabel": "单字参考调",
            "toneDetail": "阳舒 · 低升",
            "note": "取牛奶的奶；并不取其他文白读法。",
            "source": "https://en.wiktionary.org/wiki/%E5%A5%B6"
          },
          "note": "不读普通话 nǎi。"
        },
        {
          "word": "糯",
          "kana": "ヌ",
          "meaning": "糯米的糯",
          "shReading": {
            "term": "糯",
            "spelling": "⁶nu",
            "ipa": "nu",
            "tone": "23",
            "toneLabel": "单字参考调",
            "toneDetail": "阳舒 · 低升",
            "note": "来自「糯米」词条的首字读法及声调类别。",
            "source": "https://en.wiktionary.org/wiki/%E7%B3%AF%E7%B1%B3"
          },
          "note": "源词糯米的首字调类为阳舒；ヌ的う口型不同。"
        },
        {
          "word": "蟹",
          "kana": "ハ",
          "meaning": "螃蟹",
          "shReading": {
            "term": "蟹",
            "spelling": "⁵ha",
            "ipa": "ha",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E8%9F%B9"
          },
          "note": "只借音，换为日语轻呼气的 h。"
        },
        {
          "word": "花",
          "kana": "ホ",
          "meaning": "花（ho 读法）",
          "shReading": {
            "term": "花",
            "spelling": "¹ho",
            "ipa": "ho",
            "tone": "53",
            "toneLabel": "单字参考调",
            "toneDetail": "阴平 · 高降",
            "note": "另有 hua 读法。",
            "source": "https://en.wiktionary.org/wiki/%E8%8A%B1"
          },
          "note": "另有 hua；不能把所有花字读法都归为ホ。"
        },
        {
          "word": "好",
          "kana": "ホ",
          "meaning": "好、不错",
          "shReading": {
            "term": "好",
            "spelling": "⁵hau",
            "ipa": "hɔ",
            "tone": "34",
            "toneLabel": "单字参考调",
            "toneDetail": "阴去（含阴上） · 中升",
            "note": "只借相近的元音；不能直接当作日语 ほ。",
            "source": "https://en.wiktionary.org/wiki/%E5%A5%BD"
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
          "accentSource": "https://en.wiktionary.org/wiki/%E8%8A%B1",
          "accentNote": "",
          "speakText": "花"
        },
        {
          "kana": "ねこ",
          "kanji": "猫",
          "meaning": "猫",
          "mnemonic": "内・瓜",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E7%8C%AB",
          "accentNote": "",
          "speakText": "猫"
        },
        {
          "kana": "いぬ",
          "kanji": "犬",
          "meaning": "狗",
          "mnemonic": "衣・糯*",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E7%8A%AC",
          "accentNote": "",
          "speakText": "犬"
        },
        {
          "kana": "ほし",
          "kanji": "星",
          "meaning": "星星",
          "mnemonic": "花(ho)・西",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%98%9F",
          "accentNote": "",
          "speakText": "星"
        },
        {
          "kana": "ふね",
          "kanji": "船",
          "meaning": "船",
          "mnemonic": "付（双唇）・内",
          "accent": [
            1
          ],
          "accentSource": "https://www.irodori.jpf.go.jp/assets/data/wordlist_X.pdf#page=44",
          "accentNote": "",
          "speakText": "船"
        },
        {
          "kana": "ふく",
          "kanji": "服",
          "meaning": "衣服",
          "mnemonic": "付（双唇）・哥*",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%9C%8D",
          "accentNote": "",
          "speakText": "服"
        },
        {
          "kana": "なつ",
          "kanji": "夏",
          "meaning": "夏天",
          "mnemonic": "奶・做*",
          "accent": [
            2
          ],
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%81%AA%E3%81%A4",
          "accentNote": "",
          "speakText": "夏"
        },
        {
          "kana": "はし",
          "kanji": "箸",
          "meaning": "筷子",
          "mnemonic": "蟹（轻h）・西",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E7%AE%B8",
          "accentNote": "",
          "speakText": "箸"
        },
        {
          "kana": "ひと",
          "kanji": "人",
          "meaning": "人",
          "mnemonic": "hi（单练）・到（调o）",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E4%BA%BA",
          "accentNote": "这里指单独的「人」；前面有修饰语时亦可②。",
          "speakText": "ひと"
        },
        {
          "kana": "にし",
          "kanji": "西",
          "meaning": "西方",
          "mnemonic": "年・西",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E8%A5%BF",
          "accentNote": "",
          "speakText": "西"
        },
        {
          "kana": "はな",
          "kanji": "鼻",
          "meaning": "鼻子",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E9%BC%BB",
          "accentNote": "",
          "speakText": "鼻",
          "mnemonic": "蟹（轻h）・奶"
        },
        {
          "kana": "はし",
          "kanji": "橋",
          "meaning": "桥",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%A9%8B",
          "accentNote": "",
          "speakText": "橋",
          "mnemonic": "蟹（轻h）・西"
        },
        {
          "kana": "はし",
          "kanji": "端",
          "meaning": "端、边缘",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E7%AB%AF",
          "accentNote": "",
          "speakText": "端",
          "mnemonic": "蟹（轻h）・西"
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
      ],
      "sources": [
        {
          "title": "吴语学堂（上海中派）：音系、拼音及调类",
          "url": "https://github.com/NGLI/rime-wugniu_zaonhe/wiki/%E9%9F%B3%E7%B3%BB%E5%8F%8A%E6%8B%BC%E9%9F%B3%E6%96%B9%E6%A1%88#%E4%B8%8A%E6%B5%B7%E4%B8%AD%E6%B4%BE",
          "note": "按一套市区中派记法列单字调；拼音数字 1、5、6、7、8 是调类编码。按惯例把短的阴入高调写作 55。"
        },
        {
          "title": "吴语学堂：上海（中派）字词表",
          "url": "https://github.com/NGLI/rime-wugniu_zaonhe/blob/master/wugniu_zaonhe.dict.yaml",
          "note": "与词条交叉核对指定字音及常见文白异读；字表本身不提供完整的连读调。"
        },
        {
          "title": "吴语学堂：沪语查音",
          "url": "https://www.wugniu.com/",
          "note": "可查不同方言点的单字读音。"
        },
        {
          "title": "Chen 与 Gussenhoven：Shanghai Chinese（2015）",
          "url": "https://doi.org/10.1017/S0025100315000043",
          "note": "中派实录音系与变调研究；声调的具体高度会因说话人、连读单位而变。"
        },
        {
          "title": "吴语协会：中派、新派音系比较",
          "url": "https://www.wu-chinese.com/romanization/shanghai.html",
          "note": "不要让单个口音代表所有上海话。"
        },
        {
          "title": "东京外国语大学：日语高低音基础",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-08-01.php",
          "note": "高低音、下降点与平板／头高／中高／尾高，例词可对照练习。"
        },
        {
          "title": "日本国际交流基金《いろどり》词汇表",
          "url": "https://www.irodori.jpf.go.jp/resources.html",
          "note": "入门词表具有标准语调型和官方配套音频；本教材只参考事实性读音与调型，不转载音频。"
        },
        {
          "title": "东京外国语大学：元音",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-07-01.php",
          "note": "う的唇形与常见圆唇 u 有不同。"
        },
        {
          "title": "东京外国语大学：日语母音的无声化",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-03-01.php",
          "note": "い、う的声带振动有时消失，书写、词义和拍子不因此改变。"
        },
        {
          "title": "日语东京式调型参照：OJAD",
          "url": "https://gavo.t.u-tokyo.ac.jp/ojad/",
          "note": "用正式词典核对；词条旁另列相应查证链接。"
        },
        {
          "title": "东京外国语大学：は、ひ、ふ",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-06-01.php",
          "note": "三种不同的辅音位置。"
        }
      ],
      "extraLookups": [
        [
          "牛奶",
          "https://en.wiktionary.org/wiki/%E7%89%9B%E5%A5%B6"
        ],
        [
          "糯米",
          "https://en.wiktionary.org/wiki/%E7%B3%AF%E7%B1%B3"
        ],
        [
          "盐",
          "https://en.wiktionary.org/wiki/%E9%B9%BD"
        ],
        [
          "二",
          "https://en.wiktionary.org/wiki/%E4%BA%8C"
        ]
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
                "spelling": "⁶ma",
                "ipa": "ma",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E8%B2%B7"
              }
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
              "tip": "米单字是阳舒低升；与别的字连读可能改变。日语み后面接不同词也有不同高低音。",
              "ipaJa": "[mi]",
              "shReading": {
                "term": "米",
                "spelling": "⁶mi",
                "ipa": "mi",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E7%B1%B3"
              }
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
                "spelling": "⁶mu",
                "ipa": "mu",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "限定「模仿」的 mu 读法。",
                "source": "https://en.wiktionary.org/wiki/%E6%A8%A1"
              }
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
              "tip": "「蛮」还有另一调类、部分口音有紧喉起音。表示「很」的读法常记作阴平；整个「蛮好」的调不等于两个单字调。",
              "ipaJa": "[me̞]",
              "shReading": {
                "term": "蛮",
                "spelling": "¹me",
                "ipa": "me",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "这里指「很、颇」；另有阳舒读法和紧喉起音。",
                "source": "https://en.wiktionary.org/wiki/%E8%A0%BB"
              }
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
                "spelling": "⁶mo",
                "ipa": "mo",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "限定马路的 mo 读法；文读等还有 ma。",
                "source": "https://en.wiktionary.org/wiki/%E9%A6%AC"
              },
              "chartExample": "马（mo）"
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
            "description": "再念「ま・も、む・も」两组。口型一换，意思也可能跟着变。"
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
                "spelling": "¹ia",
                "ipa": "ia",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "取乌鸦里的 ia；另记有 o 的读法。",
                "source": "https://en.wiktionary.org/wiki/%E9%B4%89"
              },
              "chartExample": "鸦（ia）"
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
              "shReading": null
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
                "spelling": "⁵iau",
                "ipa": "iɔ",
                "tone": "34",
                "toneLabel": "单字参考调",
                "toneDetail": "阴去（含阴上） · 中升",
                "note": "这里指「想要、需要」，不是其他词义；ɔ 比日语 お 开。",
                "source": "https://en.wiktionary.org/wiki/%E8%A6%81"
              }
            }
          ],
          "drill": {
            "sequence": [
              "や",
              "ゆ",
              "よ"
            ],
            "cue": "鸦（ia） · yu（单独练） · 要（改 o）",
            "description": "只有三格。先慢慢滑过去，熟练后每个假名都收成一拍。"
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
                "spelling": "¹la",
                "ipa": "la",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "限定不带入声的 la；另有 laq（阳入），不能一概照搬。",
                "source": "https://en.wiktionary.org/wiki/%E6%8B%89"
              }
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
                "spelling": "⁶li",
                "ipa": "li",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E9%87%8C"
              }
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
                "spelling": "⁶lu",
                "ipa": "lu",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E8%B7%AF"
              }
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
                "spelling": "⁶le",
                "ipa": "le",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E4%BE%86"
              }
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
                "spelling": "⁶lau",
                "ipa": "lɔ",
                "tone": "23",
                "toneLabel": "单字参考调",
                "toneDetail": "阳舒 · 低升",
                "note": "",
                "source": "https://en.wiktionary.org/wiki/%E8%80%81"
              }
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
            "description": "一个音只弹一下舌尖。再试试「な・ら、に・り、ぬ・る」，听出鼻音和弹舌音的区别。"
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
                "spelling": "¹ua",
                "ipa": "ua",
                "tone": "53",
                "toneLabel": "单字参考调",
                "toneDetail": "阴平 · 高降",
                "note": "限定 ua 的读法；另有 hua。",
                "source": "https://en.wiktionary.org/wiki/%E6%AD%AA"
              },
              "chartExample": "歪（ua）"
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
              "listenText": "お",
              "listenCaption": "听お（同音）",
              "ipaJa": "[o̞]",
              "shReading": null,
              "chartExample": "同 お"
            }
          ],
          "drill": {
            "sequence": [
              "わ",
              "を"
            ],
            "cue": "歪（仅 ua 读法） · お（与を同音）",
            "description": "比较「あ・わ」：わ有一个很短的滑动。再念「お・を」：字形不同，现代标准读音一样。"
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
            "listenText": "本",
            "listenCaption": "听「ほん」",
            "chartExample": "鼻音・一拍",
            "ipaJa": "/N/（随位置变化）",
            "shReading": null
          }
        ],
        "drill": {
          "sequence": [
            "さんま",
            "あんない",
            "きんこ",
            "ほんや",
            "ほん"
          ],
          "cue": "さ・ん・ま ／ あ・ん・な・い ／ き・ん・こ ／ ほ・ん・や ／ ほ・ん",
          "description": "听后面的音，再调整嘴巴位置。每个ん都留一拍；自然讲话的实际时长会有变化，不是要求一模一样长。"
        },
        "nasalExamples": [
          {
            "word": "さんま",
            "kanji": "秋刀魚",
            "beats": "さ・ん・ま",
            "sound": "[m]",
            "context": "ま、ぱ、ば行前",
            "tip": "双唇闭合，保持鼻音；就像讲沪语「姆妈」时嘴唇闭着的姆（m̩）那种动作。没有额外元音。",
            "speak": "秋刀魚"
          },
          {
            "word": "あんない",
            "kanji": "案内",
            "beats": "あ・ん・な・い",
            "sound": "[n]",
            "context": "な、た、だ行等前",
            "tip": "舌尖靠上牙后方。先发鼻音，再继续下一个音。ん和な所用的位置很接近，但计两拍。",
            "speak": "案内"
          },
          {
            "word": "きんこ",
            "kanji": "金庫",
            "beats": "き・ん・こ",
            "sound": "[ŋ]",
            "context": "か、が行前",
            "tip": "舌背靠软腭，像沪语五的部分鼻音感觉。不要让舌尖去碰牙龈。",
            "speak": "金庫"
          },
          {
            "word": "ほんや",
            "kanji": "本屋",
            "beats": "ほ・ん・や",
            "sound": "鼻化音",
            "context": "元音、や、わ行前",
            "tip": "鼻音与相邻的元音或滑音相连，听起来常有鼻化的声音；不必刻意把嘴闭住或加一个 n。",
            "speak": "本屋"
          },
          {
            "word": "ほん",
            "kanji": "本",
            "beats": "ほ・ん",
            "sound": "常为后部鼻音，亦有鼻化等变体",
            "context": "词尾、句末；摩擦音前亦可能较靠后",
            "tip": "词尾常用比普通话 -ng 更靠后的鼻音（常记 [ɴ]），也有随说话人和相邻音而变的读法。轻轻收住鼻音，别强行卡在喉咙。",
            "speak": "本"
          }
        ],
        "compareTitle": "用上海话找鼻音动作，而不是硬配一个字",
        "compareNotes": [
          {
            "word": "姆妈",
            "reading": {
              "term": "姆妈",
              "spelling": "¹m-ma",
              "ipa": "m̩ ma",
              "tone": "55 · 21",
              "toneLabel": "连读参考调",
              "toneDetail": "第一音节较高，第二音节下降",
              "note": "",
              "source": "https://en.wiktionary.org/wiki/%E5%A7%86%E5%AA%BD"
            },
            "body": "姆是成音节的双唇鼻音。只借嘴唇闭住的动作，可以帮忙练さんま里的ん；整个姆字的声调不能带入日语。"
          },
          {
            "word": "五／鱼（ng 读法）",
            "reading": {
              "term": "五",
              "spelling": "⁶ng",
              "ipa": "ŋ̍",
              "tone": "23",
              "toneLabel": "单字参考调",
              "toneDetail": "阳舒 · 低升",
              "note": "鱼也有 ng 读法，另有 yu 等读法。",
              "source": "https://en.wiktionary.org/wiki/%E4%BA%94"
            },
            "body": "舌背发声的成音节鼻音可以帮助体会か行前的ん，并不是日语所有ん的读法。"
          },
          {
            "word": "侬",
            "reading": {
              "term": "侬",
              "spelling": "⁶non",
              "ipa": "noŋ",
              "tone": "23",
              "toneLabel": "单字参考调",
              "toneDetail": "阳舒 · 低升",
              "note": "",
              "source": "https://en.wiktionary.org/wiki/%E5%84%82"
            },
            "body": "这是一个有鼻韵尾的沪语音节。即便为了让日本人看懂而粗略写成ノン，也仍旧只有一个沪语音节；日语 の・ん 却占两拍。"
          },
          {
            "word": "侬好",
            "reading": {
              "term": "侬好",
              "spelling": "⁶non ⁵hau",
              "ipa": "noŋ hɔ",
              "tone": "33 · 34",
              "toneLabel": "连读参考调",
              "toneDetail": "独立问候的一种词条读法",
              "note": "并非按常见双音节词的首字变调公式硬算；实际会随语气变化。",
              "source": "https://en.wiktionary.org/wiki/%E5%84%82%E5%A5%BD"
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
            "spelling": "¹u-ia",
            "ipa": "u ia",
            "tone": "55 · 21",
            "toneLabel": "连读参考调",
            "toneDetail": "前高平，后降",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E7%83%8F%E9%B4%89"
          },
          "note": "取乌鸦实际记录的读法；日语ウ和ヤ的动作有微调。"
        },
        {
          "word": "糯米",
          "kana": "ヌミ",
          "meaning": "糯米",
          "shReading": {
            "term": "糯米",
            "spelling": "⁶nu-mi",
            "ipa": "nu mi",
            "tone": "22 · 44",
            "toneLabel": "连读参考调",
            "toneDetail": "前较低平，后较高平",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E7%B3%AF%E7%B1%B3"
          },
          "note": "连起来不是两个孤立的 23。"
        },
        {
          "word": "马路",
          "kana": "モル",
          "meaning": "马路",
          "shReading": {
            "term": "马路",
            "spelling": "⁶mo-lu",
            "ipa": "mo lu",
            "tone": "22 · 44",
            "toneLabel": "连读参考调",
            "toneDetail": "前较低平，后较高平",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E9%A6%AC%E8%B7%AF"
          },
          "note": "这个词里的马读 mo；日语ル另外要改舌尖和 u。"
        },
        {
          "word": "蛮",
          "kana": "メ",
          "meaning": "很、颇（蛮好）",
          "shReading": {
            "term": "蛮",
            "spelling": "¹me",
            "ipa": "me",
            "tone": "53",
            "toneLabel": "单字参考调",
            "toneDetail": "阴平 · 高降",
            "note": "这里指「很、颇」；另有阳舒读法和紧喉起音。",
            "source": "https://en.wiktionary.org/wiki/%E8%A0%BB"
          },
          "note": "表示程度的阴平读法；蛮好在句中的实际调随连读和语气变化。"
        },
        {
          "word": "米",
          "kana": "ミ",
          "meaning": "米、粮食",
          "shReading": {
            "term": "米",
            "spelling": "⁶mi",
            "ipa": "mi",
            "tone": "23",
            "toneLabel": "单字参考调",
            "toneDetail": "阳舒 · 低升",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E7%B1%B3"
          },
          "note": "用日语み的稳定一拍，别照沪语低升调。"
        },
        {
          "word": "妈妈",
          "kana": "ママ",
          "meaning": "妈妈",
          "shReading": {
            "term": "妈妈",
            "spelling": "¹ma-ma",
            "ipa": "ma ma",
            "tone": "55 · 21",
            "toneLabel": "连读参考调",
            "toneDetail": "前高平，后降",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E5%AA%BD%E5%AA%BD"
          },
          "note": "上海还常称姆妈，姆的鼻音单独在本课拨音讲解。"
        },
        {
          "word": "买",
          "kana": "マ",
          "meaning": "购买",
          "shReading": {
            "term": "买",
            "spelling": "⁶ma",
            "ipa": "ma",
            "tone": "23",
            "toneLabel": "单字参考调",
            "toneDetail": "阳舒 · 低升",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E8%B2%B7"
          },
          "note": "买的 ma 与马路的 mo 不一样。"
        },
        {
          "word": "模",
          "kana": "ム",
          "meaning": "模仿的模",
          "shReading": {
            "term": "模",
            "spelling": "⁶mu",
            "ipa": "mu",
            "tone": "23",
            "toneLabel": "单字参考调",
            "toneDetail": "阳舒 · 低升",
            "note": "限定「模仿」的 mu 读法。",
            "source": "https://en.wiktionary.org/wiki/%E6%A8%A1"
          },
          "note": "不选带入声的摸。"
        },
        {
          "word": "马",
          "kana": "モ",
          "meaning": "马路中的马",
          "shReading": {
            "term": "马",
            "spelling": "⁶mo",
            "ipa": "mo",
            "tone": "23",
            "toneLabel": "单字参考调",
            "toneDetail": "阳舒 · 低升",
            "note": "限定马路的 mo 读法；文读等还有 ma。",
            "source": "https://en.wiktionary.org/wiki/%E9%A6%AC"
          },
          "note": "也有 ma 字音，本卡只选马路里的 mo。"
        },
        {
          "word": "路",
          "kana": "ル",
          "meaning": "路",
          "shReading": {
            "term": "路",
            "spelling": "⁶lu",
            "ipa": "lu",
            "tone": "23",
            "toneLabel": "单字参考调",
            "toneDetail": "阳舒 · 低升",
            "note": "",
            "source": "https://en.wiktionary.org/wiki/%E8%B7%AF"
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
          "accentSource": "https://en.wiktionary.org/wiki/%E7%94%BA",
          "accentNote": "",
          "speakText": "町"
        },
        {
          "kana": "みみ",
          "kanji": "耳",
          "meaning": "耳朵",
          "mnemonic": "米・米",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E8%80%B3",
          "accentNote": "",
          "speakText": "耳"
        },
        {
          "kana": "むし",
          "kanji": "虫",
          "meaning": "虫子",
          "mnemonic": "模*・西",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E8%99%AB",
          "accentNote": "",
          "speakText": "虫"
        },
        {
          "kana": "め",
          "kanji": "目",
          "meaning": "眼睛",
          "mnemonic": "蛮（很）",
          "accent": [
            1
          ],
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%82%81",
          "accentNote": "",
          "speakText": "目"
        },
        {
          "kana": "もも",
          "kanji": "桃",
          "meaning": "桃子",
          "mnemonic": "马(mo)・马(mo)",
          "accent": [
            0
          ],
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%82%82%E3%82%82",
          "accentNote": "",
          "speakText": "桃"
        },
        {
          "kana": "やま",
          "kanji": "山",
          "meaning": "山",
          "mnemonic": "鸦(ia)・买",
          "accent": [
            2
          ],
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%82%84%E3%81%BE",
          "accentNote": "",
          "speakText": "山"
        },
        {
          "kana": "ゆめ",
          "kanji": "夢",
          "meaning": "梦",
          "mnemonic": "yu（单练）・蛮（很）",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E5%A4%A2",
          "accentNote": "",
          "speakText": "夢"
        },
        {
          "kana": "よる",
          "kanji": "夜",
          "meaning": "夜晚",
          "mnemonic": "要（调o）・路（轻弹、改u）",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E5%A4%9C",
          "accentNote": "",
          "speakText": "夜"
        },
        {
          "kana": "さくら",
          "kanji": "桜",
          "meaning": "樱花",
          "mnemonic": "啥・哥*・拉（轻弹）",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%A1%9C",
          "accentNote": "指树和花；不用作人名的特殊调型。",
          "speakText": "桜"
        },
        {
          "kana": "わたし",
          "kanji": "私",
          "meaning": "我",
          "mnemonic": "wa（单练）・带(ta)・西",
          "accent": [
            0
          ],
          "accentSource": "https://ja.wiktionary.org/wiki/%E3%82%8F%E3%81%9F%E3%81%97",
          "accentNote": "",
          "speakText": "わたし"
        },
        {
          "kana": "ほん",
          "kanji": "本",
          "meaning": "书",
          "mnemonic": "花(ho)・鼻音（词尾）",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%9C%AC",
          "accentNote": "",
          "speakText": "本"
        },
        {
          "kana": "にほん",
          "kanji": "日本",
          "meaning": "日本",
          "mnemonic": "年・花(ho)・鼻音（词尾）",
          "accent": [
            2
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%97%A5%E6%9C%AC",
          "accentNote": "这里仅讲にほん，不是にっぽん。",
          "speakText": "にほん"
        },
        {
          "kana": "みかん",
          "kanji": "蜜柑",
          "meaning": "橘子",
          "mnemonic": "米・价(ka)・鼻音（词尾）",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E8%9C%9C%E6%9F%91",
          "accentNote": "指水果，不是同音的「未完」。",
          "speakText": "蜜柑"
        },
        {
          "kana": "さんま",
          "kanji": "秋刀魚",
          "meaning": "秋刀鱼",
          "mnemonic": "啥・鼻音（闭唇）・买",
          "accent": [
            0
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E7%A7%8B%E5%88%80%E9%AD%9A",
          "accentNote": "",
          "speakText": "秋刀魚"
        },
        {
          "kana": "しんかんせん",
          "kanji": "新幹線",
          "meaning": "新干线",
          "mnemonic": "六拍：し・ん・か・ん・せ・ん；三个ん的位置不同。",
          "accent": [
            3
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%96%B0%E5%B9%B9%E7%B7%9A",
          "accentNote": "第一个ん在か前为舌背鼻音；中间在せ前可较靠后或鼻化；最后为词尾。",
          "speakText": "新幹線"
        },
        {
          "kana": "あんない",
          "kanji": "案内",
          "meaning": "介绍、引导",
          "accent": [
            3
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%A1%88%E5%86%85",
          "accentNote": "",
          "speakText": "案内",
          "mnemonic": "阿(a)・鼻音（舌尖）・奶・衣"
        },
        {
          "kana": "きんこ",
          "kanji": "金庫",
          "meaning": "保险箱",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E9%87%91%E5%BA%AB",
          "accentNote": "",
          "speakText": "金庫",
          "mnemonic": "ki（单练）・鼻音（舌背）・瓜"
        },
        {
          "kana": "ほんや",
          "kanji": "本屋",
          "meaning": "书店",
          "accent": [
            1
          ],
          "accentSource": "https://en.wiktionary.org/wiki/%E6%9C%AC%E5%B1%8B",
          "accentNote": "",
          "speakText": "本屋",
          "mnemonic": "花(ho)・鼻音（鼻化等）・鸦(ia)"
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
      "sources": [
        {
          "title": "吴语学堂（上海中派）：音系、拼音及调类",
          "url": "https://github.com/NGLI/rime-wugniu_zaonhe/wiki/%E9%9F%B3%E7%B3%BB%E5%8F%8A%E6%8B%BC%E9%9F%B3%E6%96%B9%E6%A1%88#%E4%B8%8A%E6%B5%B7%E4%B8%AD%E6%B4%BE",
          "note": "按一套市区中派记法列单字调；拼音数字 1、5、6、7、8 是调类编码。按惯例把短的阴入高调写作 55。"
        },
        {
          "title": "吴语学堂：上海（中派）字词表",
          "url": "https://github.com/NGLI/rime-wugniu_zaonhe/blob/master/wugniu_zaonhe.dict.yaml",
          "note": "与词条交叉核对指定字音及常见文白异读；字表本身不提供完整的连读调。"
        },
        {
          "title": "吴语学堂：沪语查音",
          "url": "https://www.wugniu.com/",
          "note": "可查不同方言点的单字读音。"
        },
        {
          "title": "Chen 与 Gussenhoven：Shanghai Chinese（2015）",
          "url": "https://doi.org/10.1017/S0025100315000043",
          "note": "中派实录音系与变调研究；声调的具体高度会因说话人、连读单位而变。"
        },
        {
          "title": "吴语协会：中派、新派音系比较",
          "url": "https://www.wu-chinese.com/romanization/shanghai.html",
          "note": "不要让单个口音代表所有上海话。"
        },
        {
          "title": "东京外国语大学：日语高低音基础",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-08-01.php",
          "note": "高低音、下降点与平板／头高／中高／尾高，例词可对照练习。"
        },
        {
          "title": "日本国际交流基金《いろどり》词汇表",
          "url": "https://www.irodori.jpf.go.jp/resources.html",
          "note": "入门词表具有标准语调型和官方配套音频；本教材只参考事实性读音与调型，不转载音频。"
        },
        {
          "title": "东京外国语大学：元音",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-07-01.php",
          "note": "う的唇形与常见圆唇 u 有不同。"
        },
        {
          "title": "东京外国语大学：日语母音的无声化",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-03-01.php",
          "note": "い、う的声带振动有时消失，书写、词义和拍子不因此改变。"
        },
        {
          "title": "日语东京式调型参照：OJAD",
          "url": "https://gavo.t.u-tokyo.ac.jp/ojad/",
          "note": "用正式词典核对；词条旁另列相应查证链接。"
        },
        {
          "title": "东京外国语大学：拨音（后接辅音）",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/02-03-01.php",
          "note": "ん在唇音、舌尖音、舌背音前的发音。"
        },
        {
          "title": "东京外国语大学：拨音（元音、摩擦音前及词尾）",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/02-04-01.php",
          "note": "说明实际的鼻音与鼻化读法。"
        },
        {
          "title": "东京外国语大学：ら行",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-02-01.php",
          "note": "日语ら行的舌尖动作。"
        },
        {
          "title": "东京外国语大学：わ",
          "url": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-07-01.php",
          "note": "注意唇形。"
        }
      ],
      "extraLookups": [
        [
          "模仿",
          "https://en.wiktionary.org/wiki/%E6%A8%A1%E4%BB%BF"
        ],
        [
          "摸",
          "https://en.wiktionary.org/wiki/%E6%91%B8"
        ],
        [
          "夜",
          "https://en.wiktionary.org/wiki/%E5%A4%9C"
        ],
        [
          "雨",
          "https://en.wiktionary.org/wiki/%E9%9B%A8"
        ],
        [
          "有",
          "https://en.wiktionary.org/wiki/%E6%9C%89"
        ],
        [
          "鱼",
          "https://en.wiktionary.org/wiki/%E9%AD%9A"
        ]
      ]
    }
  },
  "edition": "2026.12.01 发音与音调校订",
  "toneGuide": {
    "shanghaiTones": [
      {
        "code": "1",
        "name": "阴平",
        "value": "53",
        "cue": "高处往下"
      },
      {
        "code": "5",
        "name": "阴去（含阴上）",
        "value": "34",
        "cue": "由中往上"
      },
      {
        "code": "6",
        "name": "阳舒",
        "value": "23",
        "cue": "较低往上"
      },
      {
        "code": "7",
        "name": "阴入",
        "value": "55",
        "cue": "较高、短收"
      },
      {
        "code": "8",
        "name": "阳入",
        "value": "12",
        "cue": "较低、短收"
      }
    ],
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
