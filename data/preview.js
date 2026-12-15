// Chapter numbers here refer to the lecture notes. These are additional words for the preview.
export const preview = [
  // Japanese terminology for coordinates and basis changes
  // https://www.izumi-math.jp/K_Sugimoto/linear_transformation_k_sugimoto.pdf#page=30
  {
    t: 11, jp: '座標', kana: 'ざひょう', romaji: 'zahyō', en: 'Coordinates',
    parts: '座 seat · 標 mark',
    note: 'A ticket gives your 座席 (ざせき), or seat. Think of a row and seat number as two coordinates that tell you where to sit.',
    math: {
      ref: 'Definition 11.3 (i) · p. 75',
      definition: String.raw`Let $B=(b_1,\ldots,b_m)$ be an ordered basis of a subspace $V\subset\R^n$. For $x\in V$, write $$x=\lambda_1b_1+\cdots+\lambda_mb_m.$$ The unique numbers $\lambda_1,\ldots,\lambda_m$ are the coordinates of $x$ in $B$.`,
      exampleRef: 'Example 37 (2) · p. 75',
      example: String.raw`In the basis formed by the two vectors on the right, read off the coefficients. $$\begin{pmatrix}3\\4\\5\end{pmatrix}=1\begin{pmatrix}1\\0\\-1\end{pmatrix}+2\begin{pmatrix}1\\2\\3\end{pmatrix}$$ The coordinates are $1$ and $2$. The last entry checks out because $-1+2\cdot 3=5$.`
    },
    sentence: '地図上のこの点の座標を読んでみよう。',
    english: 'Let’s read the coordinates of this point on the map.'
  },
  {
    t: 11, jp: '座標ベクトル', kana: 'ざひょうべくとる', romaji: 'zahyō bekutoru', en: 'Coordinate vector',
    parts: '座標 coordinates · ベクトル vector',
    note: 'Start with 座標 (ざひょう), the individual coordinates. Add ベクトル (べくとる) to name the vector that gathers them in order.',
    math: {
      ref: 'Definition 11.3 (ii) · p. 75',
      definition: String.raw`Fix a basis $B=(b_1,\ldots,b_m)$ of $V$. For $x\in V$, write $x=\sum_{i=1}^m\lambda_i b_i$. Put the coefficients in basis order to get the coordinate vector $$[x]_B=c_B^{-1}(x)=\begin{pmatrix}\lambda_1\\\vdots\\\lambda_m\end{pmatrix}.$$`,
      exampleRef: 'Example 37 (2) · p. 75',
      example: String.raw`Take $B=(b_1,b_2)$ with $$b_1=\begin{pmatrix}1\\0\\-1\end{pmatrix},\quad b_2=\begin{pmatrix}1\\2\\3\end{pmatrix}.$$ Since $x=b_1+2b_2$, we get $$x=\begin{pmatrix}3\\4\\5\end{pmatrix},\quad [x]_B=\begin{pmatrix}1\\2\end{pmatrix}.$$ The plane has a two-vector basis, so two coordinates suffice.`
    },
    sentence: '基底$B$に関する$x$の座標ベクトルを求めよう。',
    english: 'Let’s find the coordinate vector of $x$ with respect to basis $B$.'
  },
  {
    t: 11, jp: '基底変換行列', kana: 'きていへんかんぎょうれつ', romaji: 'kitei henkan gyōretsu', en: 'Change-of-basis matrix',
    parts: '基底 basis · 変換 conversion · 行列 matrix',
    note: 'You use 変換 (へんかん) when typing in Japanese. Try converting きてい into 基底. The same word describes a change of representation here.',
    math: {
      ref: 'Definition 11.5 · p. 76',
      definition: String.raw`For a basis $B=(b_1,\ldots,b_n)$ of $\R^n$, the change-of-basis matrix $S_B=[c_B]$ has columns $b_1,\ldots,b_n$ in that order. It takes coordinates in $B$ to the original vector, so $S_B[x]_B=x$.`,
      exampleRef: 'Example 38 (2) · p. 77',
      example: String.raw`Take $B=(u,v)$ where $u$ points along the projection line and $v$ is perpendicular to it. Placing $u$ first gives $$S_B=\begin{pmatrix}-3&2\\2&3\end{pmatrix}.$$ Multiplying this matrix by itself gives $13I_2$, so $S_B^{-1}=\frac{1}{13}S_B$.`
    },
    sentence: '基底変換行列は正則行列です。',
    english: 'A change-of-basis matrix is invertible.'
  },
  // Japanese terminology for orthonormal bases and Gram–Schmidt
  // https://math.shinshu-u.ac.jp/~hanaki/edu/lin2/lin2-2019.pdf#page=8
  {
    t: 12, jp: '正規直交基底', kana: 'せいきちょっこうきてい', romaji: 'seiki chokkō kitei', en: 'Orthonormal basis',
    parts: '正規 normalized · 直交 orthogonal · 基底 basis',
    note: 'Read this in three pairs. 正規 (せいき) points to length one, 直交 (ちょっこう) to right angles, and 基底 (きてい) tells you it’s a basis.',
    math: {
      ref: 'Definition 12.3 · p. 81',
      definition: String.raw`A basis $B=(b_1,\ldots,b_m)$ of a subspace $U$ is orthonormal if all its vectors have length one and distinct vectors are orthogonal. In symbols, $$b_i\bullet b_j=\begin{cases}1 & i=j,\\0 & i\ne j.\end{cases}$$`,
      exampleRef: 'Example 39 · p. 81',
      example: String.raw`Take the standard basis $(e_1,\ldots,e_n)$ of $\R^n$. Each vector has a single $1$, so $e_i\bullet e_i=1$. For distinct indices the ones occupy different positions, so every product in $e_i\bullet e_j$ is zero.`
    },
    sentence: '標準基底は正規直交基底の一例です。',
    english: 'The standard basis is an example of an orthonormal basis.'
  },
  {
    t: 12, jp: '単位ベクトル', kana: 'たんいべくとる', romaji: 'tan’i bekutoru', en: 'Unit vector',
    parts: '単位 unit · ベクトル vector',
    note: 'You saw 単位 (たんい) in 単位行列 (たんいぎょうれつ), the identity matrix. Here, imagine an arrow exactly one unit long.',
    math: {
      ref: 'Definition 12.2 · p. 81',
      definition: String.raw`A vector $u\in\R^n$ is a unit vector if $\norm{u}=1$, or equivalently $u\bullet u=1$. Normalize any nonzero vector $v$ by dividing by its length, $$\widehat v=\frac{1}{\norm{v}}v.$$`,
      exampleRef: 'Example 40 · p. 82',
      example: String.raw`The notes project onto the line spanned by $$u=\frac{1}{\sqrt{13}}\begin{pmatrix}-3\\2\end{pmatrix}.$$ Check its length using $$u\bullet u=\frac{9+4}{13}=1.$$ The projection formula therefore simplifies to $P_u(x)=(u\bullet x)u$.`
    },
    sentence: 'このベクトルと同じ向きの単位ベクトルを求めよう。',
    english: 'Let’s find a unit vector pointing in the same direction as this vector.'
  },
  {
    t: 12, jp: 'グラム・シュミットの直交化法', kana: 'ぐらむ・しゅみっとのちょっこうかほう', romaji: 'Guramu Shumitto no chokkōkahō', en: 'Gram–Schmidt algorithm',
    parts: 'グラム・シュミット Gram–Schmidt · 直交 orthogonal · 化 make · 法 method',
    note: 'The dot separates two names. The ending 直交化 (ちょっこうか) means “making orthogonal” and 法 (ほう) means “method”.',
    math: {
      ref: 'Algorithm 12.7 · p. 83',
      definition: String.raw`Gram–Schmidt turns a basis $(b_1,\ldots,b_m)$ into an orthonormal basis of the same subspace. Start with $f_1=\widehat b_1$. For each subsequent vector, subtract its projections and normalize. $$\begin{aligned}w_l&=b_l-\sum_{i=1}^{l-1}(b_l\bullet f_i)f_i,\\f_l&=w_l/\norm{w_l}.\end{aligned}$$`,
      exampleRef: 'Example 41 · p. 84',
      example: String.raw`At step two, the projection of $b_2$ onto the first direction equals $b_1$. Subtract it to get $$w_2=\begin{pmatrix}1\\0\\2\end{pmatrix}-\begin{pmatrix}1\\1\\1\end{pmatrix}=\begin{pmatrix}0\\-1\\1\end{pmatrix}.$$ Its length is $\sqrt{2}$, so $f_2=w_2/\sqrt{2}$.`
    },
    sentence: 'グラム・シュミットの直交化法で正規直交基底を作ろう。',
    english: 'Let’s construct an orthonormal basis using the Gram–Schmidt algorithm.'
  },
  // Japanese terminology for least squares and the orthogonal complement
  // https://www.seijo.ac.jp/pdf/faeco/kenkyu/127/127-sekimoto.pdf#page=4
  {
    t: 13, jp: '最小二乗法', kana: 'さいしょうにじょうほう', romaji: 'saishō nijōhō', en: 'Least squares method',
    parts: '最小 smallest · 二乗 squaring · 法 method',
    note: '最小 (さいしょう) means “smallest”. You’ll hear 二乗 (にじょう) when someone reads $x^2$ aloud. The last kanji 法 (ほう) signals a method.',
    math: {
      ref: 'Least squares method · p. 92',
      definition: String.raw`Given a linear map $F\colon\R^n\to\R^m$ and a target $b\in\R^m$, choose $x$ to minimize $\norm{F(x)-b}$. Writing $y=F(x)$, this is equivalent to minimizing $$\sum_{i=1}^m(y_i-b_i)^2.$$`,
      exampleRef: 'Example 44 · p. 93',
      example: String.raw`Fit $f(t)=a_0+a_1t+a_2t^2$ to $(0,2)$, $(1,1)$, $(2,2)$ and $(3,3)$. Each point contributes one squared error. For the last point, square the difference $f(3)-3$ to get $$(a_0+3a_1+9a_2-3)^2.$$`
    },
    sentence: '最小二乗法でデータに直線を当てはめよう。',
    english: 'Let’s fit a straight line to the data using the least squares method.'
  },
  {
    t: 13, jp: '最小二乗解', kana: 'さいしょうにじょうかい', romaji: 'saishō nijōkai', en: 'Least squares solution',
    parts: '最小 smallest · 二乗 squaring · 解 solution',
    note: 'Watch the last character. 法 (ほう) names the method, while 解 (かい) names its solution. Look for 解 in 正解 (せいかい), a correct answer.',
    math: {
      ref: 'Normal equation · p. 93',
      definition: String.raw`A least squares solution of $Ax=b$ minimizes $\norm{Ax-b}$. It satisfies the normal equation $$A^TAx=A^Tb.$$ If the columns of $A$ are linearly independent, the solution is unique.`,
      exampleRef: 'Example 44 · p. 93',
      example: String.raw`For the quadratic fit to $(0,2)$, $(1,1)$, $(2,2)$ and $(3,3)$, the coefficients solve $$\begin{pmatrix}4&6&14\\6&14&36\\14&36&98\end{pmatrix}\!\begin{pmatrix}a_0\\a_1\\a_2\end{pmatrix}\!=\!\begin{pmatrix}8\\14\\36\end{pmatrix}.$$ This gives the best-fit polynomial $$f(t)=\frac{19}{10}-\frac{11}{10}t+\frac12t^2.$$`
    },
    sentence: 'この連立方程式の最小二乗解を求めよう。',
    english: 'Let’s find a least squares solution to this system of equations.'
  },
  {
    t: 13, jp: '直交補空間', kana: 'ちょっこうほくうかん', romaji: 'chokkō hokūkan', en: 'Orthogonal complement',
    parts: '直交 orthogonal · 補 supplement · 空間 space',
    note: '補う (おぎなう) means “to fill in what’s missing”. Picture the $y$-axis supplying the direction missing from the $x$-axis in the plane.',
    math: {
      ref: 'Definition 12.5 · p. 82',
      definition: String.raw`The orthogonal complement $U^\perp$ of a subspace $U\subset\R^n$ consists of all vectors $x\in\R^n$ perpendicular to every vector of $U$. Thus $$x\in U^\perp\iff x\bullet u=0\quad\forall u\in U.$$`,
      exampleRef: 'Example 40 · p. 82',
      example: String.raw`Take $U=\im(P_u)$ with $$u=\frac1{\sqrt{13}}\begin{pmatrix}-3\\2\end{pmatrix}.$$ A vector $x$ lies in $U^\perp$ exactly when $-3x_1+2x_2=0$. These are precisely the vectors that project to $\0$, so $U^\perp=\ker(P_u)$.`
    },
    sentence: '平面では、$x$軸の直交補空間は$y$軸です。',
    english: 'In the plane, the orthogonal complement of the $x$-axis is the $y$-axis.'
  }
]
