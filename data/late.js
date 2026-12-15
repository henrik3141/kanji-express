export const late = [
  {
    t: 5, jp: '内積', kana: 'ないせき', romaji: 'naiseki', en: 'Dot product',
    parts: '内 inside · 積 product',
    note: 'Look for 内 in 車内 (しゃない), the inside of a train or car. The same kanji gives us “inner” in “inner product”.',
    math: 'Multiply matching components, then add. For example, (1, 2) • (3, 4) = 3 + 8 = 11.',
    sentence: '二つのベクトルの内積を求めよう。',
    english: 'Let’s find the dot product of two vectors.'
  },
  {
    t: 5, jp: '直交', kana: 'ちょっこう', romaji: 'chokkō', en: 'Orthogonality',
    parts: '直 straight · 交 cross',
    note: 'Picture two streets crossing at a right angle. Look for 交 in 交差点 (こうさてん), a road intersection.',
    math: 'Two vectors are orthogonal when their dot product is zero. Try (1, 2) • (2, −1) = 2 − 2 = 0.',
    sentence: '平面上で、x軸とy軸は直交する。',
    english: 'In the plane, the x-axis and the y-axis are perpendicular.'
  },
  {
    t: 5, jp: '正射影', kana: 'せいしゃえい', romaji: 'seishaei', en: 'Orthogonal projection',
    parts: '正 right · 射 project · 影 shadow',
    note: 'On its own, 影 (かげ) means “shadow”. Imagine light hitting a line at right angles and casting a point’s shadow onto it.',
    math: 'For u = (1, 0), Pᵤ projects onto the x-axis. It sends (3, 2) to (3, 0), leaving a vertical difference of (0, 2).',
    sentence: '点を直線に正射影する。',
    english: 'Project a point orthogonally onto a line.'
  },
  {
    t: 5, jp: '回転', kana: 'かいてん', romaji: 'kaiten', en: 'Rotation',
    parts: '回 go around · 転 turn',
    note: 'Watch the plates go round at a 回転寿司 (かいてんずし) restaurant. That’s conveyor-belt sushi!',
    math: 'A 90° counterclockwise rotation about the origin sends (x, y) to (−y, x). The vector (2, 1) lands at (−1, 2).',
    sentence: '原点を中心に反時計回りに90度回転する。',
    english: 'Rotate 90 degrees counterclockwise about the origin.'
  },
  {
    t: 5, jp: '行列の積', kana: 'ぎょうれつのせき', romaji: 'gyōretsu no seki', en: 'Matrix product',
    parts: '行 row · 列 column · の of · 積 product',
    note: 'Read the kanji in order. Take a 行 (ぎょう) from the first matrix and a 列 (れつ) from the second to find one entry of the product.',
    math: 'If A is 2 × 3 and B is 3 × 4, then AB is 2 × 4. Each entry combines three pairs of numbers.',
    sentence: '行列の積では、かける順序が大切です。',
    english: 'In a matrix product, the order of multiplication matters.'
  },
  {
    t: 5, jp: '合成', kana: 'ごうせい', romaji: 'gōsei', en: 'Composition',
    parts: '合 combine · 成 make',
    note: 'A 合成写真 (ごうせいしゃしん) combines photos into one picture. A composition combines maps into one map.',
    math: 'In (G ∘ F)(x) = G(F(x)), apply F first. If F doubles and G triples a number, their composition multiplies it by 6.',
    sentence: '二つの線形写像の合成も線形写像です。',
    english: 'The composition of two linear maps is also a linear map.'
  },
  {
    t: 6, jp: '逆写像', kana: 'ぎゃくしゃぞう', romaji: 'gyaku shazō', en: 'Inverse map',
    parts: '逆 opposite · 写 copy · 像 image',
    note: 'On the wrong train? 逆方向 (ぎゃくほうこう) means “the opposite direction”. Add 逆 to 写像 (しゃぞう), a map, for its inverse.',
    math: 'If F maps ℝ to ℝ by F(x) = 2x, then F⁻¹(y) = y/2. Both F⁻¹(F(x)) = x and F(F⁻¹(y)) = y hold.',
    sentence: 'この写像の逆写像を求めよう。',
    english: 'Let’s find the inverse of this map.'
  },
  {
    t: 6, jp: '逆行列', kana: 'ぎゃくぎょうれつ', romaji: 'gyaku gyōretsu', en: 'Inverse matrix',
    parts: '逆 inverse · 行 row · 列 column',
    note: 'At a ramen shop, 行列 (ぎょうれつ) is the queue outside. In this word, it’s a matrix. Listen for the two sounds gyaku and gyō.',
    math: 'A⁻¹ is the matrix with AA⁻¹ = A⁻¹A = I. For example, 2I₂ has inverse ½I₂ because 2 × ½ = 1.',
    sentence: 'この行列には逆行列がありますか。',
    english: 'Does this matrix have an inverse?'
  },
  {
    t: 6, jp: '単位行列', kana: 'たんいぎょうれつ', romaji: 'tan’i gyōretsu', en: 'Identity matrix',
    parts: '単位 unit · 行 row · 列 column',
    note: 'A 単位 (たんい) can be a unit of length, or a credit you earn for a class. In this matrix, look for ones on the diagonal.',
    math: 'I₂ has ones on the main diagonal and zeros everywhere else. Multiplication by I₂ leaves every vector in ℝ² unchanged.',
    sentence: '単位行列の対角成分はすべて1です。',
    english: 'Every diagonal entry of an identity matrix is 1.'
  },
  {
    t: 6, jp: '正則行列', kana: 'せいそくぎょうれつ', romaji: 'seisoku gyōretsu', en: 'Invertible matrix',
    parts: '正 correct · 則 rule · 行列 matrix',
    note: 'You know 正 from 正しい (ただしい), “correct”. Here 正則 (せいそく) tells you that a matrix has an inverse.',
    math: 'A square matrix is invertible exactly when row operations can turn it into the identity matrix.',
    sentence: '正則行列には必ず逆行列があります。',
    english: 'Every invertible matrix has an inverse.'
  },
  {
    t: 6, jp: '行基本変形', kana: 'ぎょうきほんへんけい', romaji: 'gyō kihon henkei', en: 'Elementary row operations',
    parts: '行 row · 基本 basics · 変形 change of form',
    note: 'Read this long word in three chunks. 行 (ぎょう) tells you what changes, 基本 (きほん) means “basic”, and 変形 (へんけい) means “change of form”.',
    math: 'You can swap two rows, multiply a row by a nonzero number, or add a multiple of one row to another.',
    sentence: '二つの行を入れ替えるのは行基本変形の一つです。',
    english: 'Swapping two rows is one of the elementary row operations.'
  },
  {
    t: 6, jp: '鏡映', kana: 'きょうえい', romaji: 'kyōei', en: 'Reflection',
    parts: '鏡 mirror · 映 reflect',
    note: '鏡 (かがみ) is a mirror. You can spot the same kanji in 眼鏡 (めがね), eyeglasses. 映 also appears in 映画 (えいが), a movie.',
    math: 'For u = (1, 0), the reflection ρᵤ across the x-axis sends (3, 2) to (3, −2). The x-coordinate stays fixed.',
    sentence: 'x軸に関する鏡映では、x座標は変わりません。',
    english: 'Reflection across the x-axis leaves the x-coordinate unchanged.'
  },
  {
    t: 7, jp: '部分空間', kana: 'ぶぶんくうかん', romaji: 'bubun kūkan', en: 'Subspace',
    parts: '部分 part · 空間 space',
    note: '空 is read くう in 空間 (くうかん), “space”, and 空港 (くうこう), “airport”. By itself, 空 (そら) is the sky.',
    math: 'The line y = 2x is a subspace of ℝ². It contains (0, 0), and adding or scaling vectors on the line keeps you on it.',
    sentence: '原点を通る直線は平面の部分空間です。',
    english: 'A line through the origin is a subspace of the plane.'
  },
  {
    t: 7, jp: '零ベクトル', kana: 'れいべくとる', romaji: 'rei bekutoru', en: 'Zero vector',
    parts: '零 zero · ベクトル vector',
    note: 'On a chilly morning, listen for 零下 (れいか), “below zero”, in the weather forecast. In conversation, zero is often ゼロ (ぜろ).',
    math: 'Every component is zero. Adding (0, 0) to any vector in ℝ² leaves it unchanged, as in (3, 2) + (0, 0) = (3, 2).',
    sentence: 'どの部分空間も零ベクトルを含みます。',
    english: 'Every subspace contains the zero vector.'
  },
  {
    t: 7, jp: 'スカラー倍', kana: 'すからーばい', romaji: 'sukarā bai', en: 'Scalar multiple',
    parts: 'スカラー scalar · 倍 times',
    note: '二倍 (にばい) means “double” and 三倍 (さんばい) means “triple”. In linear algebra, a multiplier can even be negative.',
    math: 'Multiply every component by the same number. A scalar multiple of (2, −1) is −3(2, −1) = (−6, 3).',
    sentence: 'このベクトルは、元のベクトルのスカラー倍です。',
    english: 'This vector is a scalar multiple of the original vector.'
  },
  {
    t: 7, jp: '核', kana: 'かく', romaji: 'kaku', en: 'Kernel',
    parts: '核 core or nucleus',
    note: 'Think of the nucleus of a cell, 細胞核 (さいぼうかく). In a math lecture you might also hear カーネル (かーねる) for the kernel.',
    math: 'The kernel consists of all inputs sent to zero. For F(x, y) = x − y, ker(F) is the line x = y.',
    sentence: '線形写像の核は部分空間です。',
    english: 'The kernel of a linear map is a subspace.'
  },
  {
    t: 7, jp: '線形結合', kana: 'せんけいけつごう', romaji: 'senkei ketsugō', en: 'Linear combination',
    parts: '線形 linear · 結 tie · 合 combine',
    note: '結ぶ (むすぶ) means “to tie”. Think of tying scaled vectors together. Some books call this 一次結合 (いちじけつごう).',
    math: 'Scale vectors and add them. For example, 2(1, 1) + 3(0, 1) = (2, 5). The coefficients here are 2 and 3.',
    sentence: 'このベクトルを二つのベクトルの線形結合で表そう。',
    english: 'Let’s write this vector as a linear combination of two vectors.'
  },
  {
    t: 7, jp: '張る', kana: 'はる', romaji: 'haru', en: 'To span',
    parts: '張 stretch · る verb ending',
    note: 'テントを張る (てんとをはる) means “to pitch a tent”. Picture vectors stretching out the fabric of a plane.',
    math: 'The vectors (1, 0) and (0, 1) span ℝ² because every (x, y) can be written as x(1, 0) + y(0, 1).',
    sentence: 'この二つのベクトルが張る部分空間を求めよう。',
    english: 'Let’s find the subspace that these two vectors span.'
  },
  {
    t: 7, jp: '一次結合', kana: 'いちじけつごう', romaji: 'ichiji ketsugō', en: 'Linear combination',
    parts: '一次 first degree · 結合 combination',
    note: 'Some textbooks use 一次 (いちじ) in place of 線形 (せんけい). This is another name for 線形結合 (せんけいけつごう).',
    math: 'Subtraction works too. For example, (4, 1) − 2(1, 1) = (2, −1) uses the coefficients 1 and −2.',
    sentence: '2u − v は u と v の一次結合です。',
    english: '2u − v is a linear combination of u and v.'
  },
  {
    t: 7, jp: 'カーネル', kana: 'かーねる', romaji: 'kāneru', en: 'Kernel',
    parts: 'カー kā · ネ ne · ル ru',
    note: 'This katakana spelling borrows the English word “kernel”. The bar ー stretches the first vowel. The kanji version is 核 (かく).',
    math: 'For F(x, y) = x, solving F(x, y) = 0 gives x = 0 with y free. So ker(F) is the entire y-axis.',
    sentence: 'この写像のカーネルはy軸です。',
    english: 'The kernel of this map is the y-axis.'
  },
  {
    t: 8, jp: '線形独立', kana: 'せんけいどくりつ', romaji: 'senkei dokuritsu', en: 'Linear independence',
    parts: '線形 linear · 独 alone · 立 stand',
    note: '独立 (どくりつ) literally suggests standing alone. You’ll see it in 独立記念日 (どくりつきねんび), Independence Day. Another name is 一次独立 (いちじどくりつ).',
    math: 'The vectors (1, 0) and (0, 1) are independent. The only way to get a(1, 0) + b(0, 1) = (0, 0) is to use a = b = 0.',
    sentence: 'この二つのベクトルは線形独立ですか。',
    english: 'Are these two vectors linearly independent?'
  },
  {
    t: 8, jp: '線形従属', kana: 'せんけいじゅうぞく', romaji: 'senkei jūzoku', en: 'Linear dependence',
    parts: '線形 linear · 従 follow · 属 belong',
    note: '従う (したがう) means “to follow”. Picture one vector following another along a line. Some books use 一次従属 (いちじじゅうぞく).',
    math: 'The vectors (1, 2) and (3, 6) are dependent. We get zero with nonzero coefficients because 3(1, 2) − (3, 6) = (0, 0).',
    sentence: '零ベクトルを含むベクトルの組は線形従属です。',
    english: 'Any family of vectors containing the zero vector is linearly dependent.'
  },
  {
    t: 8, jp: '一次独立', kana: 'いちじどくりつ', romaji: 'ichiji dokuritsu', en: 'Linear independence',
    parts: '一次 first degree · 独立 independence',
    note: 'This is another name for 線形独立 (せんけいどくりつ). Spot 立 in 立つ (たつ), “to stand”, and 国立 (こくりつ), “national”.',
    math: 'For u = (1, 1) and v = (1, −1), au + bv = 0 gives a + b = a − b = 0. Only a = b = 0 works, so u and v are independent.',
    sentence: '二つのベクトルが一次独立であることを示そう。',
    english: 'Let’s show that the two vectors are linearly independent.'
  },
  {
    t: 8, jp: '一次従属', kana: 'いちじじゅうぞく', romaji: 'ichiji jūzoku', en: 'Linear dependence',
    parts: '一次 first degree · 従属 dependence',
    note: 'This means the same as 線形従属 (せんけいじゅうぞく). The last kanji also turns up on forms in 所属 (しょぞく), “affiliation”.',
    math: 'The three vectors (1, 0), (0, 1) and (1, 1) are dependent because the first two add up to the third.',
    sentence: '平面上の三つのベクトルは必ず一次従属です。',
    english: 'Any three vectors in the plane are linearly dependent.'
  },
  {
    t: 9, jp: '基底', kana: 'きてい', romaji: 'kitei', en: 'Basis',
    parts: '基 foundation · 底 bottom',
    note: 'Both kanji suggest something underneath. The bottom of the sea is 海底 (かいてい). On its own, 底 is read そこ.',
    math: 'A basis spans the space and is linearly independent. For example, (1, 1) and (0, 1) form a basis of ℝ².',
    sentence: 'この部分空間の基底を一つ求めよう。',
    english: 'Let’s find one basis for this subspace.'
  },
  {
    t: 9, jp: '標準基底', kana: 'ひょうじゅんきてい', romaji: 'hyōjun kitei', en: 'Standard basis',
    parts: '標準 standard · 基 foundation · 底 bottom',
    note: 'You may already know 標準 (ひょうじゅん) from Japanese class. 標準語 (ひょうじゅんご) is the standard variety of a language.',
    math: 'In ℝ² the standard basis consists of e₁ = (1, 0) and e₂ = (0, 1). For example, (4, 3) = 4e₁ + 3e₂.',
    sentence: '標準基底を使ってベクトルを表そう。',
    english: 'Let’s express a vector using the standard basis.'
  },
  {
    t: 9, jp: '次元', kana: 'じげん', romaji: 'jigen', en: 'Dimension',
    parts: '次 next · 元 origin',
    note: 'Manga characters live in 二次元 (にじげん), the 2D world. Step off the page and you’re back in 三次元 (さんじげん), or 3D.',
    math: 'Count the vectors in any basis. The plane z = 0 in ℝ³ has dimension 2 because (1, 0, 0) and (0, 1, 0) form a basis.',
    sentence: 'この部分空間の次元はいくつですか。',
    english: 'What is the dimension of this subspace?'
  }
]
