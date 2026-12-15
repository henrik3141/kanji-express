export const late = [
  {
    t: 5, jp: '内積', kana: 'ないせき', romaji: 'naiseki', en: 'Dot product',
    parts: '内 inside · 積 product',
    note: 'Look for 内 in 車内 (しゃない), the inside of a train or car. The same kanji gives us “inner” in “inner product”.',
    math: {
      ref: 'Definition 5.1 (i) · p. 35',
      definition: String.raw`For $u,v\in\R^n$, the dot product is the number obtained by multiplying corresponding entries and adding the results. $$u\bullet v=u_1v_1+\cdots+u_nv_n.$$`,
      exampleRef: 'Example 20 · p. 37',
      example: String.raw`Take $u=\begin{pmatrix}1\\1\end{pmatrix}$ and $x=\begin{pmatrix}x_1\\x_2\end{pmatrix}$. The two dot products used in the projection formula are $$\begin{aligned}u\bullet u&=1\cdot1+1\cdot1=2,\\u\bullet x&=1\cdot x_1+1\cdot x_2\\&=x_1+x_2.\end{aligned}$$`
    },
    sentence: '二つのベクトルの内積を求めよう。',
    english: 'Let’s find the dot product of two vectors.'
  },
  {
    t: 5, jp: '直交', kana: 'ちょっこう', romaji: 'chokkō', en: 'Orthogonality',
    parts: '直 straight · 交 cross',
    note: 'Picture two streets crossing at a right angle. Look for 交 in 交差点 (こうさてん), a road intersection.',
    math: {
      ref: 'Definition 5.1 (ii) · p. 35',
      definition: String.raw`Two vectors $u,v\in\R^n$ are orthogonal if $u\bullet v=0$. For two nonzero vectors, this means that the angle between them is $90^\circ$.`,
      exampleRef: 'Example 19 · p. 34',
      example: String.raw`The map $F$ rotates each vector by a quarter turn. $$x=\begin{pmatrix}x_1\\x_2\end{pmatrix},\quad F(x)=\begin{pmatrix}-x_2\\x_1\end{pmatrix}.$$ The dot product confirms the right angle in the diagram. $$x\bullet F(x)=-x_1x_2+x_2x_1=0.$$`
    },
    sentence: '平面上で、$x$軸と$y$軸は直交する。',
    english: 'In the plane, the $x$-axis and the $y$-axis are perpendicular.'
  },
  {
    t: 5, jp: '正射影', kana: 'せいしゃえい', romaji: 'seishaei', en: 'Orthogonal projection',
    parts: '正 right · 射 project · 影 shadow',
    note: 'On its own, 影 (かげ) means “shadow”. Imagine light hitting a line at right angles and casting a point’s shadow onto it.',
    math: {
      ref: 'Definition 5.3 · pp. 36–37',
      definition: String.raw`For a nonzero $u\in\R^n$, the orthogonal projection onto the line spanned by $u$ is $$P_u(x)=\frac{u\bullet x}{u\bullet u}\,u.$$ The difference $x-P_u(x)$ is orthogonal to $u$.`,
      exampleRef: 'Example 20 · pp. 37–38',
      example: String.raw`For $u=\begin{pmatrix}1\\1\end{pmatrix}$, the line is the diagonal. The projection replaces both entries by their average. $$P_u\begin{pmatrix}1\\3\end{pmatrix}=\frac{1+3}{2}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}2\\2\end{pmatrix}.$$`
    },
    sentence: '点を直線に正射影する。',
    english: 'Project a point orthogonally onto a line.'
  },
  {
    t: 5, jp: '回転', kana: 'かいてん', romaji: 'kaiten', en: 'Rotation',
    parts: '回 go around · 転 turn',
    note: 'Watch the plates go round at a 回転寿司 (かいてんずし) restaurant. That’s conveyor-belt sushi!',
    math: {
      ref: 'Definition 5.7 · p. 40',
      definition: String.raw`The counterclockwise rotation of the plane about the origin through an angle $\varphi$ is the linear map with matrix $$[\rot_\varphi]=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}.$$`,
      exampleRef: 'Example 19 · p. 34',
      example: String.raw`At $\varphi=\pi/2$, the cosine is $0$ and the sine is $1$. This gives the quarter turn in the opening example. $$\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}-x_2\\x_1\end{pmatrix}.$$`
    },
    sentence: '原点を中心に反時計回りに$90$度回転する。',
    english: 'Rotate $90$ degrees counterclockwise about the origin.'
  },
  {
    t: 5, jp: '行列の積', kana: 'ぎょうれつのせき', romaji: 'gyōretsu no seki', en: 'Matrix product',
    parts: '行 row · 列 column · の of · 積 product',
    note: 'Read the kanji in order. Take a 行 (ぎょう) from the first matrix and a 列 (れつ) from the second to find one entry of the product.',
    math: {
      ref: 'Definition 6.2 · p. 43',
      definition: String.raw`Let $A\in\R^{l\times m}$ and let $B\in\R^{m\times n}$ have columns $v_1,\ldots,v_n$. The product $AB$ is the $l\times n$ matrix whose columns are $Av_1,\ldots,Av_n$.`,
      exampleRef: 'Example 23 (1) · p. 43',
      example: String.raw`Multiply $A$ by each column of $B$. $$A=\begin{pmatrix}1&-1\\0&1\\1&0\end{pmatrix},\quad B=\begin{pmatrix}1&2\\3&-1\end{pmatrix}.$$ The first entry is $1\cdot1-1\cdot3=-2$. $$AB=\begin{pmatrix}-2&3\\3&-1\\1&2\end{pmatrix}.$$`
    },
    sentence: '行列の積では、かける順序が大切です。',
    english: 'In a matrix product, the order of multiplication matters.'
  },
  {
    t: 5, jp: '合成', kana: 'ごうせい', romaji: 'gōsei', en: 'Composition',
    parts: '合 combine · 成 make',
    note: 'A 合成写真 (ごうせいしゃしん) combines photos into one picture. A composition combines maps into one map.',
    math: {
      ref: 'Definition 3.3 · p. 24',
      definition: String.raw`For $f:X\to Y$ and $g:Y\to Z$, the composition $g\circ f:X\to Z$ is given by $$(g\circ f)(x)=g(f(x)).$$ Apply $f$ first, then $g$.`,
      exampleRef: 'Example 22 · pp. 42–43',
      example: String.raw`Follow the first standard vector through $F$ and then $G$. $$e_1\xrightarrow{F}\begin{pmatrix}1\\3\end{pmatrix}\xrightarrow{G}\begin{pmatrix}-2\\3\\1\end{pmatrix}.$$ The result is the first column of $[G\circ F]$.`
    },
    sentence: '二つの線形写像の合成も線形写像です。',
    english: 'The composition of two linear maps is also a linear map.'
  },
  {
    t: 6, jp: '逆写像', kana: 'ぎゃくしゃぞう', romaji: 'gyaku shazō', en: 'Inverse map',
    parts: '逆 opposite · 写 copy · 像 image',
    note: 'On the wrong train? 逆方向 (ぎゃくほうこう) means “the opposite direction”. Add 逆 to 写像 (しゃぞう), a map, for its inverse.',
    math: {
      ref: 'Chapter 7, inverse maps · p. 52',
      definition: String.raw`For $f:X\to Y$, its inverse $g=f^{-1}:Y\to X$ must satisfy both identities $$g\circ f=\id_X,\qquad f\circ g=\id_Y.$$ Thus $g(y)$ is the unique solution of $f(x)=y$.`,
      exampleRef: 'Example 27 · pp. 52–53',
      example: String.raw`For $F:\R^2\to\R^2$ with $$[F]=\begin{pmatrix}1&3\\2&4\end{pmatrix},$$ solving $F(x)=y$ gives $$F^{-1}(y)=\begin{pmatrix}-2y_1+\frac32y_2\\[2pt]y_1-\frac12y_2\end{pmatrix}.$$`
    },
    sentence: 'この写像の逆写像を求めよう。',
    english: 'Let’s find the inverse of this map.'
  },
  {
    t: 6, jp: '逆行列', kana: 'ぎゃくぎょうれつ', romaji: 'gyaku gyōretsu', en: 'Inverse matrix',
    parts: '逆 inverse · 行 row · 列 column',
    note: 'At a ramen shop, 行列 (ぎょうれつ) is the queue outside. In this word, it’s a matrix. Listen for the two sounds gyaku and gyō.',
    math: {
      ref: 'Definition 7.3 · p. 54',
      definition: String.raw`If $A=[F]$ for an invertible linear map $F:\R^n\to\R^n$, the inverse matrix is $A^{-1}=[F^{-1}]$. Multiplication in either order gives the identity. $$AA^{-1}=A^{-1}A=I_n.$$`,
      exampleRef: 'Example 28 · p. 55',
      example: String.raw`Row operations on $(A\mid I_2)$ give $(I_2\mid A^{-1})$. $$A=\begin{pmatrix}1&3\\2&4\end{pmatrix},\quad A^{-1}=\begin{pmatrix}-2&\frac32\\1&-\frac12\end{pmatrix}.$$ Check the top left entry of $AA^{-1}$ by computing $1\cdot(-2)+3\cdot1=1$.`
    },
    sentence: 'この行列には逆行列がありますか。',
    english: 'Does this matrix have an inverse?'
  },
  {
    t: 6, jp: '単位行列', kana: 'たんいぎょうれつ', romaji: 'tan’i gyōretsu', en: 'Identity matrix',
    parts: '単位 unit · 行 row · 列 column',
    note: 'A 単位 (たんい) can be a unit of length, or a credit you earn for a class. In this matrix, look for ones on the diagonal.',
    math: {
      ref: 'Example 16 (1) · p. 29',
      definition: String.raw`The identity matrix $I_n$ is the square matrix with ones on the main diagonal and zeros elsewhere. It represents the identity map, so $I_nx=x$ for every $x\in\R^n$.`,
      exampleRef: 'Example 23 (3) · p. 43',
      example: String.raw`Here two matrices multiply to give $I_2$. $$\begin{pmatrix}1&-2\\-1&3\end{pmatrix}\begin{pmatrix}3&2\\1&1\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}.$$ Notice how the upper right entry vanishes because $1\cdot2-2\cdot1=0$.`
    },
    sentence: '単位行列の対角成分はすべて$1$です。',
    english: 'Every diagonal entry of an identity matrix is $1$.'
  },
  {
    t: 6, jp: '正則行列', kana: 'せいそくぎょうれつ', romaji: 'seisoku gyōretsu', en: 'Invertible matrix',
    parts: '正 correct · 則 rule · 行列 matrix',
    note: 'You know 正 from 正しい (ただしい), “correct”. Here 正則 (せいそく) tells you that a matrix has an inverse.',
    math: {
      ref: 'Theorem 7.4 · p. 54',
      definition: String.raw`A square matrix $A\in\R^{n\times n}$ has an inverse exactly when its row-reduced echelon form is the identity matrix. $$\rref(A)=I_n.$$`,
      exampleRef: 'Example 28 · p. 55',
      example: String.raw`Row operations reduce the matrix on the left to the identity on the right. $$\begin{pmatrix}1&3\\2&4\end{pmatrix}\sim\begin{pmatrix}1&0\\0&1\end{pmatrix}.$$ Both columns have pivots, so this matrix is invertible.`
    },
    sentence: '正則行列には必ず逆行列があります。',
    english: 'Every invertible matrix has an inverse.'
  },
  {
    t: 6, jp: '行基本変形', kana: 'ぎょうきほんへんけい', romaji: 'gyō kihon henkei', en: 'Elementary row operations',
    parts: '行 row · 基本 basics · 変形 change of form',
    note: 'Read this long word in three chunks. 行 (ぎょう) tells you what changes, 基本 (きほん) means “basic”, and 変形 (へんけい) means “change of form”.',
    math: {
      ref: 'Definition 2.6 · p. 18',
      definition: String.raw`There are three elementary row operations. Add a multiple of one row to another, multiply a row by a nonzero number, or interchange two rows.`,
      exampleRef: 'Example 10, matrix form · p. 19',
      example: String.raw`The row operations take the augmented matrix to row-reduced echelon form. $$\begin{aligned}(A\mid b)&=\left(\begin{array}{ccc|c}1&2&3&1\\1&1&4&2\end{array}\right)\\[3pt]&\sim\left(\begin{array}{ccc|c}1&0&5&3\\0&1&-1&-1\end{array}\right).\end{aligned}$$ The solution set stays the same. The first two columns contain pivots, so $x_3$ is free.`
    },
    sentence: '二つの行を入れ替えるのは行基本変形の一つです。',
    english: 'Swapping two rows is one of the elementary row operations.'
  },
  {
    t: 6, jp: '鏡映', kana: 'きょうえい', romaji: 'kyōei', en: 'Reflection',
    parts: '鏡 mirror · 映 reflect',
    note: '鏡 (かがみ) is a mirror. You can spot the same kanji in 眼鏡 (めがね), eyeglasses. 映 also appears in 映画 (えいが), a movie.',
    math: {
      ref: 'Definition 5.5 · p. 39',
      definition: String.raw`For nonzero $u\in\R^n$, reflection along the line spanned by $u$ fixes the component along the line and reverses the perpendicular component. $$\rho_u(x)=2\frac{u\bullet x}{u\bullet u}\,u-x.$$`,
      exampleRef: 'Example 21 · p. 39',
      example: String.raw`For $u=\begin{pmatrix}1\\1\end{pmatrix}$, the mirror is the diagonal. Reflection exchanges $e_1$ and $e_2$, so its matrix swaps the two coordinates. $$[\rho_u]=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$`
    },
    sentence: '$x$軸に関する鏡映では、$x$座標は変わりません。',
    english: 'Reflection across the $x$-axis leaves the $x$-coordinate unchanged.'
  },
  {
    t: 7, jp: '部分空間', kana: 'ぶぶんくうかん', romaji: 'bubun kūkan', en: 'Subspace',
    parts: '部分 part · 空間 space',
    note: '空 is read くう in 空間 (くうかん), “space”, and 空港 (くうこう), “airport”. By itself, 空 (そら) is the sky.',
    math: {
      ref: 'Definition 8.1 · p. 57',
      definition: String.raw`A subset $U\subseteq\R^n$ is a subspace if it contains $\0$ and is closed under addition and scalar multiplication. For any $u,v\in U$ and $\lambda\in\R$, this requires $$u+v\in U,\qquad \lambda u\in U.$$`,
      exampleRef: 'Example 29 (2) · p. 57',
      example: String.raw`For $v\ne\0$ in $\R^2$, the line $$U=\{\lambda v\mid\lambda\in\R\}$$ is a subspace. Taking $\lambda=0$ gives the origin, and sums and scalar multiples stay on the line.`
    },
    sentence: '原点を通る直線は平面の部分空間です。',
    english: 'A line through the origin is a subspace of the plane.'
  },
  {
    t: 7, jp: '零ベクトル', kana: 'れいべくとる', romaji: 'rei bekutoru', en: 'Zero vector',
    parts: '零 zero · ベクトル vector',
    note: 'On a chilly morning, listen for 零下 (れいか), “below zero”, in the weather forecast. In conversation, zero is often ゼロ (ぜろ).',
    math: {
      ref: 'Theorem 2.10, proof · p. 19',
      definition: String.raw`The zero vector $\0$ in $\R^n$ is the column vector with all $n$ entries equal to zero. Row operations on this column always give the same vector $\0$.`,
      exampleRef: 'Example 29 (3) · p. 57',
      example: String.raw`Every subspace contains $\0$. Test the plane in $\R^3$ given by $$x_1+x_2-3x_3=4.$$ Substituting $\0$ gives $0+0-3\cdot0=0\ne4$. The plane misses the origin, so it fails the subspace test.`
    },
    sentence: 'どの部分空間も零ベクトルを含みます。',
    english: 'Every subspace contains the zero vector.'
  },
  {
    t: 7, jp: 'スカラー倍', kana: 'すからーばい', romaji: 'sukarā bai', en: 'Scalar multiple',
    parts: 'スカラー scalar · 倍 times',
    note: '二倍 (にばい) means “double” and 三倍 (さんばい) means “triple”. In linear algebra, a multiplier can even be negative.',
    math: {
      ref: 'Definition 2.2 · p. 17',
      definition: String.raw`For $v\in\R^n$ and a real number $\lambda$, the scalar multiple $\lambda v$ is obtained by multiplying every entry by $\lambda$. $$(\lambda v)_i=\lambda v_i.$$`,
      exampleRef: 'Example 29 (4) · p. 57',
      example: String.raw`Consider the vectors in $\R^3$ with $-1\le x_1\le1$. Doubling one of them gives $$2\begin{pmatrix}1\\0\\0\end{pmatrix}=\begin{pmatrix}2\\0\\0\end{pmatrix}.$$ The first entry is now too large. This set fails closure under scalar multiplication.`
    },
    sentence: 'このベクトルは、元のベクトルのスカラー倍です。',
    english: 'This vector is a scalar multiple of the original vector.'
  },
  {
    t: 7, jp: '核', kana: 'かく', romaji: 'kaku', en: 'Kernel',
    parts: '核 core or nucleus',
    note: 'Think of the nucleus of a cell, 細胞核 (さいぼうかく). In a math lecture you might also hear カーネル (かーねる) for the kernel.',
    math: {
      ref: 'Definition 8.2 · p. 58',
      definition: String.raw`The kernel of a linear map $F:\R^n\to\R^m$ consists of the inputs that map to zero. $$\ker(F)=\{x\in\R^n\mid F(x)=\0\}.$$`,
      exampleRef: 'Example 30 (2) · p. 59',
      example: String.raw`Solve $[F]x=\0$ with $$[F]=\begin{pmatrix}1&1\\2&1\\0&1\end{pmatrix}.$$ The last row gives $x_2=0$. Then the first row gives $x_1=0$. Thus $\ker(F)=\{\0\}$.`
    },
    sentence: '線形写像の核は部分空間です。',
    english: 'The kernel of a linear map is a subspace.'
  },
  {
    t: 7, jp: '線形結合', kana: 'せんけいけつごう', romaji: 'senkei ketsugō', en: 'Linear combination',
    parts: '線形 linear · 結 tie · 合 combine',
    note: '結ぶ (むすぶ) means “to tie”. Think of tying scaled vectors together. Some books call this 一次結合 (いちじけつごう).',
    math: {
      ref: 'Definition 8.4 (i) · p. 60',
      definition: String.raw`A linear combination of $v_1,\ldots,v_n\in\R^m$ is a vector of the form $$u=\lambda_1v_1+\cdots+\lambda_nv_n,$$ where the coefficients $\lambda_1,\ldots,\lambda_n$ are real numbers.`,
      exampleRef: 'Example 31 (1) · p. 60',
      example: String.raw`Choose the coefficients $2$ and $1$. $$2\begin{pmatrix}0\\1\\0\end{pmatrix}+\begin{pmatrix}1\\0\\3\end{pmatrix}=\begin{pmatrix}1\\2\\3\end{pmatrix}.$$ The first vector supplies the middle entry. The second supplies the other two.`
    },
    sentence: 'このベクトルを二つのベクトルの線形結合で表そう。',
    english: 'Let’s write this vector as a linear combination of two vectors.'
  },
  {
    t: 7, jp: '張る', kana: 'はる', romaji: 'haru', en: 'To span',
    parts: '張 stretch · る verb ending',
    note: 'テントを張る (てんとをはる) means “to pitch a tent”. Picture vectors stretching out the fabric of a plane.',
    math: {
      ref: 'Definition 8.4 (ii) · p. 60',
      definition: String.raw`The span of $v_1,\ldots,v_n$ is the set of all their linear combinations. The vectors span a subspace $U$ when $$U=\spa\{v_1,\ldots,v_n\}.$$`,
      exampleRef: 'Example 31 (2) · p. 60',
      example: String.raw`Every $x\in\R^n$ can be written as $$x=x_1e_1+\cdots+x_ne_n.$$ The entries of $x$ give the coefficients. This shows that $e_1,\ldots,e_n$ span all of $\R^n$.`
    },
    sentence: 'この二つのベクトルが張る部分空間を求めよう。',
    english: 'Let’s find the subspace that these two vectors span.'
  },
  {
    t: 7, jp: '一次結合', kana: 'いちじけつごう', romaji: 'ichiji ketsugō', en: 'Linear combination',
    parts: '一次 first degree · 結合 combination',
    note: 'Some textbooks use 一次 (いちじ) in place of 線形 (せんけい). This is another name for 線形結合 (せんけいけつごう).',
    math: {
      ref: 'Definition 8.4 (i) · p. 60',
      definition: String.raw`A linear combination of $v_1,\ldots,v_n\in\R^m$ is a sum of scalar multiples $$\lambda_1v_1+\cdots+\lambda_nv_n.$$ The real coefficients can be positive, negative or zero.`,
      exampleRef: 'Example 32 · p. 65',
      example: String.raw`One column of $[G]$ is a linear combination of two others. $$2\begin{pmatrix}1\\1\end{pmatrix}-\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}.$$ The coefficients are $2$ and $-1$. Removing the column $\begin{pmatrix}2\\1\end{pmatrix}$ leaves the span unchanged.`
    },
    sentence: '$2u-v$ は $u$ と $v$ の一次結合です。',
    english: '$2u-v$ is a linear combination of $u$ and $v$.'
  },
  {
    t: 7, jp: 'カーネル', kana: 'かーねる', romaji: 'kāneru', en: 'Kernel',
    parts: 'カー kā · ネ ne · ル ru',
    note: 'This katakana spelling borrows the English word “kernel”. The bar ー stretches the first vowel. The kanji version is 核 (かく).',
    math: {
      ref: 'Definition 8.2 · p. 58',
      definition: String.raw`The kernel of a linear map $F:\R^n\to\R^m$ is the set of solutions of $[F]x=\0$. $$\ker(F)=\{x\in\R^n\mid F(x)=\0\}.$$`,
      exampleRef: 'Example 30 (1) · p. 59',
      example: String.raw`For $u\ne\0$, the projection onto the line spanned by $u$ satisfies $$P_u(v)=\0\iff u\bullet v=0.$$ So $\ker(P_u)$ consists of all vectors orthogonal to $u$. In $\R^2$ this is a line, and in $\R^3$ it is a plane.`
    },
    sentence: 'この写像のカーネルは$y$軸です。',
    english: 'The kernel of this map is the $y$-axis.'
  },
  {
    t: 8, jp: '線形独立', kana: 'せんけいどくりつ', romaji: 'senkei dokuritsu', en: 'Linear independence',
    parts: '線形 linear · 独 alone · 立 stand',
    note: '独立 (どくりつ) literally suggests standing alone. You’ll see it in 独立記念日 (どくりつきねんび), Independence Day. Another name is 一次独立 (いちじどくりつ).',
    math: {
      ref: 'Definition 9.2 (i) · p. 65',
      definition: String.raw`Vectors $v_1,\ldots,v_l\in\R^m$ are linearly independent if the equation $$\lambda_1v_1+\cdots+\lambda_lv_l=\0$$ has only the solution $\lambda_1=\cdots=\lambda_l=0$.`,
      exampleRef: 'Example 33 · p. 66',
      example: String.raw`Take the first two vectors from the example. $$v_1=\begin{pmatrix}1\\1\\2\end{pmatrix},\quad v_2=\begin{pmatrix}1\\-1\\1\end{pmatrix}.$$ For $\lambda_1v_1+\lambda_2v_2=\0$, the first two entries give $\lambda_1+\lambda_2=0$ and $\lambda_1-\lambda_2=0$. Both coefficients must be zero.`
    },
    sentence: 'この二つのベクトルは線形独立ですか。',
    english: 'Are these two vectors linearly independent?'
  },
  {
    t: 8, jp: '線形従属', kana: 'せんけいじゅうぞく', romaji: 'senkei jūzoku', en: 'Linear dependence',
    parts: '線形 linear · 従 follow · 属 belong',
    note: '従う (したがう) means “to follow”. Picture one vector following another along a line. Some books use 一次従属 (いちじじゅうぞく).',
    math: {
      ref: 'Definition 9.2 (ii) · p. 65',
      definition: String.raw`Vectors $v_1,\ldots,v_l\in\R^m$ are linearly dependent if there are real coefficients, at least one nonzero, such that $$\lambda_1v_1+\cdots+\lambda_lv_l=\0.$$`,
      exampleRef: 'Example 33 · pp. 65–66',
      example: String.raw`The three columns satisfy a relation with coefficients $-2$, $3$ and $1$. $$-2\begin{pmatrix}1\\1\\2\end{pmatrix}+3\begin{pmatrix}1\\-1\\1\end{pmatrix}+\begin{pmatrix}-1\\5\\1\end{pmatrix}=\0.$$ The third vector is twice the first minus three times the second. The first two already span the same subspace.`
    },
    sentence: '零ベクトルを含むベクトルの組は線形従属です。',
    english: 'Any family of vectors containing the zero vector is linearly dependent.'
  },
  {
    t: 8, jp: '一次独立', kana: 'いちじどくりつ', romaji: 'ichiji dokuritsu', en: 'Linear independence',
    parts: '一次 first degree · 独立 independence',
    note: 'This is another name for 線形独立 (せんけいどくりつ). Spot 立 in 立つ (たつ), “to stand”, and 国立 (こくりつ), “national”.',
    math: {
      ref: 'Definition 9.2 (i) · p. 65',
      definition: String.raw`Vectors $v_1,\dots,v_l\in\R^m$ are linearly independent if the only way to obtain $$\lambda_1v_1+\cdots+\lambda_lv_l=\0$$ is to use zero for every coefficient.`,
      exampleRef: 'Example 33 · p. 66',
      example: String.raw`For the first two vectors, the augmented matrix of $\lambda_1v_1+\lambda_2v_2=\0$ reduces to $$\left(\begin{array}{cc|c}1&1&0\\1&-1&0\\2&1&0\end{array}\right)\sim\left(\begin{array}{cc|c}1&0&0\\0&1&0\\0&0&0\end{array}\right).$$ Both coefficient columns contain pivots, so the two vectors are independent.`
    },
    sentence: '二つのベクトルが一次独立であることを示そう。',
    english: 'Let’s show that the two vectors are linearly independent.'
  },
  {
    t: 8, jp: '一次従属', kana: 'いちじじゅうぞく', romaji: 'ichiji jūzoku', en: 'Linear dependence',
    parts: '一次 first degree · 従属 dependence',
    note: 'This means the same as 線形従属 (せんけいじゅうぞく). The last kanji also turns up on forms in 所属 (しょぞく), “affiliation”.',
    math: {
      ref: 'Definition 9.2 (ii) · p. 65',
      definition: String.raw`A family of vectors is linearly dependent when some choice of coefficients, at least one nonzero, gives $$\lambda_1v_1+\cdots+\lambda_lv_l=\0.$$`,
      exampleRef: 'Example 33 · pp. 65–66',
      example: String.raw`For the three columns of $$\begin{pmatrix}1&1&-1\\1&-1&5\\2&1&1\end{pmatrix},$$ the solutions are $(\lambda_1,\lambda_2,\lambda_3)=(-2t,3t,t)$ with $t\in\R$. Taking $t=1$ proves dependence. $$-2v_1+3v_2+v_3=\0.$$`
    },
    sentence: '平面上の三つのベクトルは必ず一次従属です。',
    english: 'Any three vectors in the plane are linearly dependent.'
  },
  {
    t: 9, jp: '基底', kana: 'きてい', romaji: 'kitei', en: 'Basis',
    parts: '基 foundation · 底 bottom',
    note: 'Both kanji suggest something underneath. The bottom of the sea is 海底 (かいてい). On its own, 底 is read そこ.',
    math: {
      ref: 'Definition 10.1 · p. 68',
      definition: String.raw`Let $V\subset\R^n$ be a subspace. Vectors $v_1,\ldots,v_l\in V$ form a basis of $V$ when they are linearly independent and $$V=\spa\{v_1,\ldots,v_l\}.$$`,
      exampleRef: 'Example 34 (1) · p. 68',
      example: String.raw`Take $e_1$ and $v=\begin{pmatrix}1\\1\end{pmatrix}$. They span $\R^2$ because $$\begin{pmatrix}a\\b\end{pmatrix}=(a-b)e_1+bv.$$ To get the zero vector, both coefficients must vanish. So the two vectors form a basis.`
    },
    sentence: 'この部分空間の基底を一つ求めよう。',
    english: 'Let’s find one basis for this subspace.'
  },
  {
    t: 9, jp: '標準基底', kana: 'ひょうじゅんきてい', romaji: 'hyōjun kitei', en: 'Standard basis',
    parts: '標準 standard · 基 foundation · 底 bottom',
    note: 'You may already know 標準 (ひょうじゅん) from Japanese class. 標準語 (ひょうじゅんご) is the standard variety of a language.',
    math: {
      ref: 'Example 34 (3) · p. 68',
      definition: String.raw`The standard basis of $\R^n$ is $\{e_1,\ldots,e_n\}$. Each $e_i$ has a $1$ in position $i$ and zeros everywhere else.`,
      exampleRef: 'Example 34 (1) · p. 68',
      example: String.raw`The first of the three bases of $\R^2$ in the notes is $$e_1=\begin{pmatrix}1\\0\end{pmatrix},\quad e_2=\begin{pmatrix}0\\1\end{pmatrix}.$$ Add these vectors to get $\begin{pmatrix}1\\1\end{pmatrix}$, the vector shared by the other two bases.`
    },
    sentence: '標準基底を使ってベクトルを表そう。',
    english: 'Let’s express a vector using the standard basis.'
  },
  {
    t: 9, jp: '次元', kana: 'じげん', romaji: 'jigen', en: 'Dimension',
    parts: '次 next · 元 origin',
    note: 'Manga characters live in 二次元 (にじげん), the 2D world. Step off the page and you’re back in 三次元 (さんじげん), or 3D.',
    math: {
      ref: 'Definition 10.3 · p. 69',
      definition: String.raw`The dimension $\dim(V)$ of a subspace $V\subset\R^n$ is the number of vectors in a basis of $V$. Every basis of $V$ has the same size.`,
      exampleRef: 'Example 35 (2) · p. 69',
      example: String.raw`Let $U$ be the span of these three vectors, in order. $$\begin{pmatrix}1\\1\\2\end{pmatrix},\quad\begin{pmatrix}1\\-1\\1\end{pmatrix},\quad\begin{pmatrix}-1\\5\\1\end{pmatrix}$$ The third is twice the first minus three times the second. The first two are independent, so they form a basis and $\dim(U)=2$.`
    },
    sentence: 'この部分空間の次元はいくつですか。',
    english: 'What is the dimension of this subspace?'
  }
]
