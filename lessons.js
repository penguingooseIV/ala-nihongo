/*
 * 连载教材内容放在这个文件。每课有基本音、沪语拼读、日语词和练习。
 * 沪语例字是市区常见读音的近音提示，不是标准沪语正字注音。
 */
window.ALA_TEXTBOOK = {
  coursePlan: [
    { id: '01', title: '五十音图（一）', subtitle: 'あ行・か行', available: true },
    { id: '02', title: '五十音图（二）', subtitle: 'さ行・た行', available: false },
    { id: '03', title: '五十音图（三）', subtitle: 'な行・は行', available: false },
    { id: '04', title: '五十音图（四）', subtitle: 'ま行・や行・ら行・わ行・ん', available: false },
    { id: '05', title: '清音变浊音', subtitle: '浊音・半浊音', available: false },
    { id: '06', title: '小っ和一根横线', subtitle: '促音・长音・拨音的节拍', available: false },
    { id: '07', title: '小ゃ、小ゅ、小ょ', subtitle: '拗音', available: false }
  ],
  lessons: {
    '01': {
      title: '五十音图（一）', subtitle: 'あ行・か行', headline: '阿、衣、乌、爱、哦。',
      chartHint: '「き」是重点：沪语找不到合适的直接同音字，不要硬套。',
      lead: '侬好！第一课先学十个假名。不要看见五十音图就想一口气背下来：先从最熟悉的上海闲话入手，弄懂这十个声音，便可以读几个真正的日语单词了。',
      rows: [
        {
          id: 'a-row', name: 'あ行', latin: 'a / i / u / e / o', heading: '先把五个元音念清楚',
          intro: '这五个音是日语的基础。以后大多数假名，都可以看作是在它们前面加上一个辅音。嘴巴的形状比沪语汉字的声调更重要：先不带入沪语的声调，一音一音念。',
          sounds: [
            { hira: 'あ', kata: 'ア', romaji: 'a', example: '啊', phrase: '阿姨的「阿」', status: '音很近', kind: 'close', description: '像平日招呼阿姨时第一个「阿」的声音。嘴巴自然张开，不必特别用力，把 a 念得清清楚楚。日语的「あ」是一拍，短短念一下即可。', tip: '别拿「阿拉」的「阿」当完全同音：阿拉在沪语里常有短促的入声收尾，日语「あ」不需要喉咙在末尾突然收住。' },
            { hira: 'い', kata: 'イ', romaji: 'i', example: '衣', phrase: '衣裳的「衣」', status: '音很近', kind: 'close', description: '把衣裳的「衣」读一遍，便有了日语「い」的感觉。舌头稍微抬高，嘴唇自然向两边放开，像在轻轻微笑。', tip: '不是英语字母 I 的发音。不要念成两个元音，只念一个干净的 i。' },
            { hira: 'う', kata: 'ウ', romaji: 'u', example: '乌', phrase: '乌龟的「乌」', status: '稍改口型', kind: 'adjust', description: '可以先从沪语「乌」的声音出发。不过念日语「う」时，嘴唇放松一些，通常不需要像普通话的 u 那样往前噘得很圆。', tip: '听起来和沪语「乌」很接近，但并非完全一个声音。别读得像英语的字母 U（you）。' },
            { hira: 'え', kata: 'エ', romaji: 'e', example: '爱', phrase: '爱惜的「爱」', status: '音很近', kind: 'close', description: '上海闲话的「爱」是不是听起来像 e？这正好可以帮助记住日语「え」。嘴巴比念「い」时张开一点，保持一个稳定的元音。', tip: '一定要用上海话读「爱」！普通话 ài 有滑动的尾音，不能拿来念日语「え」。' },
            { hira: 'お', kata: 'オ', romaji: 'o', example: '蛙', phrase: '青蛙的「蛙」；或「哦」的感叹声', status: '音很近', kind: 'close', description: '某些市区沪语口音里，「蛙」读起来接近日语 o。念「お」时嘴巴略圆，口腔比「う」更打开一点。', tip: '有的沪语说话人会把 o 和 u 念得很接近。要是侬自己的「蛙」听起来像 u，就以日语示范为准，专门区别 お 和 う。' }
          ],
          drill: { sequence: ['あ', 'い', 'う', 'え', 'お'], cue: '啊 · 衣 · 乌 · 爱 · 蛙', description: '慢慢念一遍，再稍微快一点。注意是五个独立的声音，每个各一拍。' }
        },
        {
          id: 'ka-row', name: 'か行', latin: 'ka / ki / ku / ke / ko', heading: '在元音前面加一个 k',
          intro: '有了 あ・い・う・え・お，再把舌头后部轻轻碰到上面的软腭，然后放开，就能得到 k 加元音的五个声音。其中「き」最值得上海话学习者留心。',
          sounds: [
            { hira: 'か', kata: 'カ', romaji: 'ka', example: '加', phrase: '加减的「加」；价钿的「价」', status: '音很近', kind: 'close', description: '按沪语念「加」。上海话里这个声音是 ka，而不是普通话的 jiā。日语「か」也可以从这个声音出发，直接接上 あ行的 a。', tip: '日语的 k 不必刻意吹出很强的一口气，也不要念成浊音。尽量回到清清楚楚的 k+a。' },
            { hira: 'き', kata: 'キ', romaji: 'ki', example: '没有直接同音字', phrase: '用「加」的起音 k + 「衣」的 i', status: '重点练习', kind: 'focus', description: '先念上海话「加」，保留 k 的舌背起音；再把后面的 a 换成「衣」的 i。两者合在同一拍，就得到 ki。舌背依旧参与起音，不能把它换成「鸡」的声音。', tip: '这里尤其重要：上海话「鸡」的声母是类似 j/ch 的塞擦音，反而更接近日语以后要学的「ち」，不是「き」。不要用「鸡」给 ki 硬注音。' },
            { hira: 'く', kata: 'ク', romaji: 'ku', example: '哥', phrase: '哥哥的「哥」或「歌」', status: '稍改口型', kind: 'adjust', description: '沪语里的哥哥，听起来近似 ku-ku，用来记这个假名很方便。先学好「う」的口型，再在前面加一个 k，就是日语「く」。', tip: '别念普通话 gē，也别把嘴唇刻意噘得特别圆。口型跟本课的「う」一样。' },
            { hira: 'け', kata: 'ケ', romaji: 'ke', example: '盖', phrase: '盖子的「盖」；拣（挑选）', status: '音很近', kind: 'close', description: '有的市区沪语口音里，「盖」和「拣」的韵母是 e 或接近 e。念日语「け」时，把 か 的 a 换成 え 的 e，就完成了。', tip: '沪语例字会因文白读与年龄有些不同。不要念成普通话 gài 或 jiǎn，也别在 ke 后面多加一个 i。' },
            { hira: 'こ', kata: 'コ', romaji: 'ko', example: '瓜', phrase: '西瓜的「瓜」；挂衣裳的「挂」', status: '音很近', kind: 'close', description: '沪语「瓜」「挂」的一种常见读法就是 ko 附近的声音。把 か 的 a 换成 お 的 o，日语「こ」便出来了。', tip: '「こ」不是普通话的 guā、guà，也不是「く」。如果自己的沪语 o、u 不分，练习交替念 お・う、こ・く。' }
          ],
          drill: { sequence: ['か', 'き', 'く', 'け', 'こ'], cue: '加 · k＋衣 · 哥 · 盖 · 瓜', description: '把每个元音前都加上同一个 k。特别留心き：只换元音，不换成鸡的声母。' }
        }
      ],
      shanghai: [
        { word: '阿姨', kana: 'アイ', meaning: '阿姨', note: '「阿」和「姨」两个音相近；「姨」的沪语声母仍有细微区别。' },
        { word: '哥哥', kana: 'クク', meaning: '哥哥', note: '沪语两次 ku，日语假名可以近似写成两个 ク。' },
        { word: '爱', kana: 'エ', meaning: '喜欢、爱', note: '一个单独的 e 音，不是普通话的 ai。' },
        { word: '挂', kana: 'コ', meaning: '挂起来', note: '采用市区沪语的 ko 读法。' },
        { word: '加', kana: 'カ', meaning: '加上', note: '熟悉的 ka 音。' },
        { word: '盖', kana: 'ケ', meaning: '盖子、盖起来', note: '接近 ke，部分口音更像 kɛ。' }
      ],
      japanese: [
        { kana: 'あい', kanji: '愛', meaning: '爱', mnemonic: '阿姨（近音）' },
        { kana: 'いえ', kanji: '家', meaning: '家', mnemonic: '衣＋爱' },
        { kana: 'あお', kanji: '青', meaning: '蓝、青色', mnemonic: '啊＋蛙' },
        { kana: 'かお', kanji: '顔', meaning: '脸', mnemonic: '加＋蛙' },
        { kana: 'くく', kanji: '九九', meaning: '九九乘法表', mnemonic: '哥哥（近音）' },
        { kana: 'こえ', kanji: '声', meaning: '声音', mnemonic: '瓜＋爱' },
        { kana: 'いけ', kanji: '池', meaning: '池塘', mnemonic: '衣＋盖' },
        { kana: 'えき', kanji: '駅', meaning: '车站', mnemonic: '爱＋ki（单独练）' }
      ],
      quiz: [
        { prompt: '沪语「爱」最接近日语哪个假名？', options: ['あ', 'え', 'い', 'お'], answer: 'え', explanation: '沪语的「爱」近似 e，所以是 え／エ。' },
        { prompt: '片假名「ク」与哪个平假名同音？', options: ['こ', 'け', 'く', 'か'], answer: 'く', explanation: 'く和ク读音相同，都是 ku。' },
        { prompt: '下列哪一种办法最适合练习日语「き」？', options: ['把“鸡”直接念出来', 'k 的起音加上「衣」的 i', '把“哥”拖长'], answer: 'k 的起音加上「衣」的 i', explanation: '上海话「鸡」更像日语的ち；き是 k+i。' },
        { prompt: '「哥哥」可以近似写成什么假名？', options: ['カカ', 'ケケ', 'ココ', 'クク'], answer: 'クク', explanation: '沪语「哥哥」的 ku-ku 接近日语 クク。' },
        { prompt: '日语「かお（顔）」是什么意思？', options: ['脸', '声音', '家', '车站'], answer: '脸', explanation: 'かお是「脸」，可以用沪语的「加＋蛙」来帮助记忆其读音。' }
      ],
      sources: [
        { title: '吴语协会：上海话拼音方案（中派）', url: 'https://www.wu-chinese.com/romanization/shanghai.html', note: '了解不同声母、韵母，以及上海话内部口音差别。' },
        { title: '吴语协会：新派上海话拼音方案', url: 'https://www.wu-chinese.com/romanization/new_shanghai.html', note: '了解新派市区音系。' },
        { title: 'Yiya Chen & Carlos Gussenhoven (2015): Shanghai Chinese', url: 'https://doi.org/10.1017/S0025100315000043', note: '核对沪语辅音、元音与音节配合限制。' },
        { title: 'TJF 日本語教育：発音指導の手引き', url: 'https://www.tjf.or.jp/wp/wp-content/uploads/2025/09/f015d602e8770c9fa5ec4186e93db30c.pdf', note: '参考日语五十音、拍与发音教学。' },
        { title: '上海话音节对照表', url: 'https://eigo-tips.com/wp-content/uploads/2022/12/c925c109762e60256007f25d2cfc54e8.pdf', note: '核对常见沪语例字与音节。' }
      ]
    }
  }
};
