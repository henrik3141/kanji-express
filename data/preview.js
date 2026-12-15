// Chapter numbers here refer to the lecture notes. These are additional words for the preview.
export const preview = [
  // Japanese terminology for coordinates and basis changes
  // https://www.izumi-math.jp/K_Sugimoto/linear_transformation_k_sugimoto.pdf#page=30
  {
    t: 11, jp: '座標', kana: 'ざひょう', romaji: 'zahyō', en: 'Coordinates',
    parts: '座 seat · 標 mark',
    note: 'A ticket gives your 座席 (ざせき), or seat. Think of a row and seat number as two coordinates that tell you where to sit.',
    math: 'In a basis B = (b₁, b₂), the coordinates of x = 3b₁ + 2b₂ are 3 and 2. The order follows the order of the basis vectors.',
    sentence: '地図上のこの点の座標を読んでみよう。',
    english: 'Let’s read the coordinates of this point on the map.'
  },
  {
    t: 11, jp: '座標ベクトル', kana: 'ざひょうべくとる', romaji: 'zahyō bekutoru', en: 'Coordinate vector',
    parts: '座標 coordinates · ベクトル vector',
    note: 'Start with 座標 (ざひょう), the individual coordinates. Add ベクトル (べくとる) to name the vector that gathers them in order.',
    math: 'Take B = ((1, 0), (1, 1)). Since x = (5, 2) = 3(1, 0) + 2(1, 1), its coordinate vector is [x]_B = (3, 2).',
    sentence: '基底Bに関するxの座標ベクトルを求めよう。',
    english: 'Let’s find the coordinate vector of x with respect to basis B.'
  },
  {
    t: 11, jp: '基底変換行列', kana: 'きていへんかんぎょうれつ', romaji: 'kitei henkan gyōretsu', en: 'Change-of-basis matrix',
    parts: '基底 basis · 変換 conversion · 行列 matrix',
    note: 'You use 変換 (へんかん) when typing in Japanese. Try converting きてい into 基底. The same word describes a change of representation here.',
    math: 'For a basis B of ℝ², put the basis vectors in the columns of S_B. Then S_B[x]_B = x converts the coordinates in B to standard coordinates.',
    sentence: '基底変換行列は正則行列です。',
    english: 'A change-of-basis matrix is invertible.'
  },
  // Japanese terminology for orthonormal bases and Gram–Schmidt
  // https://math.shinshu-u.ac.jp/~hanaki/edu/lin2/lin2-2019.pdf#page=8
  {
    t: 12, jp: '正規直交基底', kana: 'せいきちょっこうきてい', romaji: 'seiki chokkō kitei', en: 'Orthonormal basis',
    parts: '正規 normalized · 直交 orthogonal · 基底 basis',
    note: 'Read this in three pairs. 正規 (せいき) points to length one, 直交 (ちょっこう) to right angles, and 基底 (きてい) tells you it’s a basis.',
    math: 'The standard basis of ℝ² is orthonormal. Its vectors (1, 0) and (0, 1) both have length 1 and their dot product is 0.',
    sentence: '標準基底は正規直交基底の一例です。',
    english: 'The standard basis is an example of an orthonormal basis.'
  },
  {
    t: 12, jp: '単位ベクトル', kana: 'たんいべくとる', romaji: 'tan’i bekutoru', en: 'Unit vector',
    parts: '単位 unit · ベクトル vector',
    note: 'You saw 単位 (たんい) in 単位行列 (たんいぎょうれつ), the identity matrix. Here, imagine an arrow exactly one unit long.',
    math: 'A unit vector has length 1. For u = (3/5, 4/5), we get u • u = 9/25 + 16/25 = 1.',
    sentence: 'このベクトルと同じ向きの単位ベクトルを求めよう。',
    english: 'Let’s find a unit vector pointing in the same direction as this vector.'
  },
  {
    t: 12, jp: 'グラム・シュミットの直交化法', kana: 'ぐらむ・しゅみっとのちょっこうかほう', romaji: 'Guramu Shumitto no chokkōkahō', en: 'Gram–Schmidt algorithm',
    parts: 'グラム・シュミット Gram–Schmidt · 直交 orthogonal · 化 make · 法 method',
    note: 'The dot separates two names. The ending 直交化 (ちょっこうか) means “making orthogonal” and 法 (ほう) means “method”.',
    math: 'Start with (1, 0) and (1, 2). Subtract the projection (1, 0) from the second vector to get (0, 2). Divide by 2 to get (0, 1).',
    sentence: 'グラム・シュミットの直交化法で正規直交基底を作ろう。',
    english: 'Let’s construct an orthonormal basis using the Gram–Schmidt algorithm.'
  },
  // Japanese terminology for least squares and the orthogonal complement
  // https://www.seijo.ac.jp/pdf/faeco/kenkyu/127/127-sekimoto.pdf#page=4
  {
    t: 13, jp: '最小二乗法', kana: 'さいしょうにじょうほう', romaji: 'saishō nijōhō', en: 'Least squares method',
    parts: '最小 smallest · 二乗 squaring · 法 method',
    note: '最小 (さいしょう) means “smallest”. You’ll hear 二乗 (にじょう) when someone reads x² aloud. The last kanji 法 (ほう) signals a method.',
    math: 'To fit one number x to two measurements, 2 and 6, choose x to make the sum of squared errors (x − 2)² + (x − 6)² as small as possible.',
    sentence: '最小二乗法でデータに直線を当てはめよう。',
    english: 'Let’s fit a straight line to the data using the least squares method.'
  },
  {
    t: 13, jp: '最小二乗解', kana: 'さいしょうにじょうかい', romaji: 'saishō nijōkai', en: 'Least squares solution',
    parts: '最小 smallest · 二乗 squaring · 解 solution',
    note: 'Watch the last character. 法 (ほう) names the method, while 解 (かい) names its solution. Look for 解 in 正解 (せいかい), a correct answer.',
    math: 'For x = 2 and x = 6 taken together, the least squares solution is x = 4 because (x − 2)² + (x − 6)² = 2(x − 4)² + 8.',
    sentence: 'この連立方程式の最小二乗解を求めよう。',
    english: 'Let’s find a least squares solution to this system of equations.'
  },
  {
    t: 13, jp: '直交補空間', kana: 'ちょっこうほくうかん', romaji: 'chokkō hokūkan', en: 'Orthogonal complement',
    parts: '直交 orthogonal · 補 supplement · 空間 space',
    note: '補う (おぎなう) means “to fill in what’s missing”. Picture the y-axis supplying the direction missing from the x-axis in the plane.',
    math: 'In ℝ², let U be the x-axis. Its orthogonal complement is the y-axis, exactly the vectors that project to zero under P_U.',
    sentence: '平面では、x軸の直交補空間はy軸です。',
    english: 'In the plane, the orthogonal complement of the x-axis is the y-axis.'
  }
]
