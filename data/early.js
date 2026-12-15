export const early = [
  {
    t: 1, jp: '線形代数学', kana: 'せんけいだいすうがく', romaji: 'senkei daisūgaku', en: 'Linear algebra',
    parts: '線 line · 形 form · 代 substitute · 数 number · 学 study',
    note: 'Spot 線 on the Nagoya subway. It ends both 名城線 (めいじょうせん), the Meijo Line, and 東山線 (ひがしやません), the Higashiyama Line.',
    math: {
      ref: 'Introduction · p. 5',
      definition: String.raw`Linear algebra studies vector spaces and the linear maps between them. An early problem in the course is solving a linear system, a finite collection of linear equations in the same unknowns.`,
      exampleRef: 'Example 1 · pp. 7–8',
      example: String.raw`How many cakes $x_1$ and tarts $x_2$ did the bakery make? The chocolate, sugar and egg totals give $$\begin{aligned}2x_1+3x_2&=77\\3x_1+5x_2&=124\\4x_1+7x_2&=171.\end{aligned}$$ The same pair, $x_1=13$ and $x_2=17$, satisfies all three equations.`
    },
    sentence: '私は線形代数学が大好きです。',
    english: 'I love linear algebra!'
  },
  {
    t: 1, jp: '線形', kana: 'せんけい', romaji: 'senkei', en: 'Linear',
    parts: '線 line · 形 form',
    note: 'Think “line-shaped”. In 人形 (にんぎょう), a doll, the same 形 suggests a human shape and sounds like ぎょう.',
    math: {
      ref: 'Definition 1.1 (i) · p. 8',
      definition: String.raw`An equation is linear in $x_1,\ldots,x_n$ if it has the form $$a_1x_1+\cdots+a_nx_n=b,$$ where the coefficients $a_i$ and the right side $b$ are fixed real numbers.`,
      exampleRef: 'Example 6 · p. 12',
      example: String.raw`In $$(a-1)x_1+3x_2=2,$$ the coefficient $a-1$ depends on a parameter. For each fixed $a\in\R$, the equation is linear in $x_1,x_2$. If $a=1$, the first term vanishes and $x_2=\frac23$.`
    },
    sentence: 'この方程式は線形です。',
    english: 'This equation is linear.'
  },
  {
    t: 1, jp: '代数学', kana: 'だいすうがく', romaji: 'daisūgaku', en: 'Algebra',
    parts: '代 substitute · 数 number · 学 study',
    note: 'Imagine a letter standing in for a number. The 代 in 時代 (じだい), an era, also has the reading だい.',
    math: {
      ref: 'Linear systems · p. 8',
      definition: String.raw`Algebra lets us represent unknown quantities by symbols. A solution of a linear system assigns values to those symbols so that every equation holds at once.`,
      exampleRef: 'Exercise 5 · p. 15',
      example: String.raw`A ramen shop in Sakae sells $x$ miso, $y$ Taiwan and $z$ tonkotsu bowls. The salt, garlic and chili totals give $$\begin{aligned}3x+2y+2z&=142\\x+2y+3z&=146\\4y+z&=152.\end{aligned}$$ The solution is $(10,32,24)$. Check the chili total with $4\cdot32+24=152$.`
    },
    sentence: '代数学では文字を使います。',
    english: 'We use letters in algebra.'
  },
  {
    t: 1, jp: '数学', kana: 'すうがく', romaji: 'sūgaku', en: 'Mathematics',
    parts: '数 number · 学 study',
    note: 'Look for 数 in 数字 (すうじ), a digit, and 学 in 学生 (がくせい), a student. Put the two first characters together.',
    math: {
      ref: 'Implication and equivalence · p. 9',
      definition: String.raw`A mathematical statement is either true or false. An implication $p\Rightarrow q$ rules out the case where $p$ is true and $q$ is false. An equivalence $p\Leftrightarrow q$ requires both directions.`,
      exampleRef: 'Remark on implication · p. 9',
      example: String.raw`For real $x$, squaring gives $$x=2\ \Rightarrow\ x^2=4.$$ The converse fails. Try $x=-2$. Its square is also $4$, so the equation $x^2=4$ alone cannot tell you the sign of $x$.`
    },
    sentence: '今日は数学の授業があります。',
    english: 'I have a mathematics class today.'
  },
  {
    t: 3, jp: '行列', kana: 'ぎょうれつ', romaji: 'gyōretsu', en: 'Matrix',
    parts: '行 row · 列 column',
    note: 'A long 行列 outside a ramen shop is a queue. Inside the classroom, the same two kanji tell you the order of a matrix’s dimensions.',
    math: {
      ref: 'Definition 2.1 (i) · p. 16',
      definition: String.raw`An $m\times n$ matrix $A=(a_{ij})$ is a rectangular array of real numbers with $m$ rows and $n$ columns. The entry $a_{ij}$ lies in row $i$ and column $j$. The set of all such matrices is $\R^{m\times n}$.`,
      exampleRef: 'Example 10 · p. 17',
      example: String.raw`Read rows before columns to get the size of $$A=\begin{pmatrix}1&2&3\\1&1&4\end{pmatrix}.$$ Two rows and three columns give $A\in\R^{2\times3}$. Follow the second row to the third column to find $a_{23}=4$.`
    },
    sentence: 'この行列は2行3列です。',
    english: 'This matrix has two rows and three columns.'
  },
  {
    t: 3, jp: '方程式', kana: 'ほうていしき', romaji: 'hōteishiki', en: 'Equation',
    parts: '方 way · 程 degree · 式 formula',
    note: 'The last character can also mean “ceremony”. Look for it at 入学式 (にゅうがくしき), the entrance ceremony, and 卒業式 (そつぎょうしき), graduation.',
    math: {
      ref: 'Definition 1.1 · p. 8',
      definition: String.raw`A linear equation asks for values of the unknowns that make $a_1x_1+\cdots+a_nx_n=b$ true. In a system, the same values must satisfy every equation.`,
      exampleRef: 'Example 2 · pp. 8–9',
      example: String.raw`The system $$\begin{aligned}x_1+3x_2&=1\\-2x_1+x_2&=2\end{aligned}$$ has the unique solution $x_1=-\frac57$, $x_2=\frac47$. Check both equations by substitution. The left sides become $\frac{-5+12}{7}=1$ and $\frac{10+4}{7}=2$.`
    },
    sentence: 'この方程式を解いてください。',
    english: 'Please solve this equation.'
  },
  {
    t: 3, jp: 'ベクトル', kana: 'べくとる', romaji: 'bekutoru', en: 'Vector',
    parts: 'ベ be · ク ku · ト to · ル ru',
    note: 'This word uses katakana throughout. Tap out the four beats as you draw an arrow from the origin.',
    math: {
      ref: 'Definition 2.1 (ii) · p. 16',
      definition: String.raw`A column vector of size $n$ is an $n\times1$ matrix. Its $n$ real entries are its components. We write $\R^n=\R^{n\times1}$ for the set of these vectors.`,
      exampleRef: 'Example 8 · p. 16',
      example: String.raw`In the plane, draw $u$ and then place the tail of $v$ at the tip of $u$. The final tip gives their sum. Adding the components gives the same result $$\begin{pmatrix}2\\-1\end{pmatrix}+\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}3\\1\end{pmatrix}.$$`
    },
    sentence: '二つのベクトルを足しましょう。',
    english: 'Let’s add the two vectors.'
  },
  {
    t: 3, jp: '行', kana: 'ぎょう', romaji: 'gyō', en: 'Row',
    parts: '行 row or line of text',
    note: 'Read 行 as ぎょう when counting rows. On your way to class you might say 大学に行きます (だいがくにいきます), “I’m going to university.”',
    math: {
      ref: 'Definition 2.3 · p. 17',
      definition: String.raw`Row $i$ of $A\in\R^{m\times n}$ consists of the entries $a_{i1},\ldots,a_{in}$. It determines component $i$ of $Av$ for $v\in\R^n$ by the rule $$(Av)_i=\sum_{j=1}^n a_{ij}v_j.$$`,
      exampleRef: 'Example 9 · p. 17',
      example: String.raw`Find the middle entry of the product $$\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}\begin{pmatrix}-1\\3\end{pmatrix}=\begin{pmatrix}11\\13\\15\end{pmatrix}.$$ Only row two contributes to that entry. It gives $2\cdot(-1)+5\cdot3=13$.`
    },
    sentence: '第1行を見てください。',
    english: 'Please look at the first row.'
  },
  {
    t: 3, jp: '列', kana: 'れつ', romaji: 'retsu', en: 'Column',
    parts: '列 column or queue',
    note: 'At the station, 列に並ぶ (れつにならぶ) means “to line up”. Picture a queue of numbers stretching down the page.',
    math: {
      ref: 'Definition 2.1 (i) · p. 16',
      definition: String.raw`Column $j$ of $A\in\R^{m\times n}$ is the vector formed by fixing the second index and reading $a_{1j},\ldots,a_{mj}$ from top to bottom. It has $m$ entries.`,
      exampleRef: 'Exercise 8 (i) · p. 21',
      example: String.raw`In the product $$\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}\begin{pmatrix}1\\-1\\2\end{pmatrix}=\begin{pmatrix}5\\11\end{pmatrix},$$ the third column contributes twice its value. For instance, the bottom entry is $4-5+2\cdot6=11$.`
    },
    sentence: '第3列の成分を読み上げてください。',
    english: 'Please read out the entries in the third column.'
  },
  {
    t: 3, jp: '行列方程式', kana: 'ぎょうれつほうていしき', romaji: 'gyōretsu hōteishiki', en: 'Matrix equation',
    parts: '行列 matrix · 方程式 equation',
    note: 'Split the word after 列. The first two kanji tell you what kind of object you might be solving for.',
    math: {
      ref: 'Matrix–vector products · p. 17',
      definition: String.raw`A linear system can be written as the matrix equation $Ax=b$. For $A\in\R^{m\times n}$ and $b\in\R^m$, the unknown column $x\in\R^n$ must satisfy one equation per row.`,
      exampleRef: 'Example 10 · pp. 17–18',
      example: String.raw`One solution of $$\begin{pmatrix}1&2&3\\1&1&4\end{pmatrix}x=\begin{pmatrix}1\\2\end{pmatrix}$$ comes from setting the free variable $x_3=0$. Then $x_1=3$ and $x_2=-1$. The two rows give $3-2=1$ and $3-1=2$.`
    },
    sentence: 'この行列方程式で求めるのはベクトル$x$です。',
    english: 'The unknown in this matrix equation is the vector $x$.'
  },
  {
    t: 3, jp: '代数方程式', kana: 'だいすうほうていしき', romaji: 'daisū hōteishiki', en: 'Algebraic equation',
    parts: '代数 algebra · 方程式 equation',
    note: 'You already know 代数 from 代数学 (だいすうがく), algebra. Replace the final 学 with 方程式 (ほうていしき) to name a type of equation.',
    math: {
      ref: 'Real solutions · p. 7',
      definition: String.raw`An algebraic equation in one unknown has the form $p(x)=0$ for a polynomial $p$. A real solution is a root $x\in\R$. The diagonal of a unit square satisfies $x^2=1+1=2$. Its length is the positive root $\sqrt2$.`,
      exampleRef: 'Example 15 (4) · p. 26',
      example: String.raw`Which targets $y$ can the map $f_4(x)=x^2+1$ reach? The equation $$x^2=y-1$$ has a real solution exactly when $y\ge1$. Thus $\im(f_4)=[1,\infty)$.`
    },
    sentence: '$x^2=2$ は代数方程式です。',
    english: '$x^2=2$ is an algebraic equation.'
  },
  {
    t: 3, jp: 'ベクトル方程式', kana: 'べくとるほうていしき', romaji: 'bekutoru hōteishiki', en: 'Vector equation',
    parts: 'ベクトル vector · 方程式 equation',
    note: 'The switch from katakana to kanji marks the word boundary. Read the last three characters just as you would in any other equation.',
    math: {
      ref: 'Definition 2.2 · p. 17',
      definition: String.raw`For vectors $u,w,b\in\R^n$, the equation $u+w=b$ means that $u_i+w_i=b_i$ for each $i=1,\ldots,n$. This follows from the definition of matrix addition applied to columns.`,
      exampleRef: 'Exercise 8 (i) · p. 21',
      example: String.raw`The notes ask for $u+w$ in $\R^3$. Match the entries in each row to obtain $$\begin{pmatrix}1\\-1\\2\end{pmatrix}+\begin{pmatrix}-1\\2\\2\end{pmatrix}=\begin{pmatrix}0\\1\\4\end{pmatrix}.$$ The first components cancel, while the two equal last components add to $4$.`
    },
    sentence: 'このベクトル方程式を成分ごとに解きます。',
    english: 'We solve this vector equation component by component.'
  },
  {
    t: 3, jp: '線型方程式', kana: 'せんけいほうていしき', romaji: 'senkei hōteishiki', en: 'Linear equation',
    parts: '線 line · 型 type · 方程式 equation',
    note: 'The sheet uses 型 here. You may also see 線形方程式 (せんけいほうていしき). Both spellings have the same reading and meaning.',
    math: {
      ref: 'Definition 1.1 (i) · p. 8',
      definition: String.raw`With fixed real numbers $a_1,\ldots,a_n,b$, a linear equation has the form $$a_1x_1+\cdots+a_nx_n=b.$$ A variable with coefficient zero can take any value without affecting this equation.`,
      exampleRef: 'Example 4 · p. 11',
      example: String.raw`The first equation of the reduced system is $x_1+x_2=0$. We can choose $x_2=t$ freely, and then $x_1=-t$. The remaining equations fix $x_3=x_4=-1$, giving one solution for every $t\in\R$.`
    },
    sentence: '$x_1+x_2=0$ は線型方程式です。',
    english: '$x_1+x_2=0$ is a linear equation.'
  },
  {
    t: 4, jp: '集合', kana: 'しゅうごう', romaji: 'shūgō', en: 'Set',
    parts: '集 gather · 合 join',
    note: '駅前に集合！ (えきまえにしゅうごう) means “Meet in front of the station!” Imagine the members of a set gathering there.',
    math: {
      ref: 'Sets and functions · p. 23',
      definition: String.raw`A set is a well-defined collection of distinct objects called elements. We write $x\in A$ when $x$ belongs to $A$. The intersection $A\cap B$ contains exactly the elements that belong to both sets.`,
      exampleRef: 'Example 14 · p. 24',
      example: String.raw`Take $A=\{-1,2,3\}$ and $B=\mathbb{N}=\{1,2,3,\ldots\}$. Which elements survive the intersection? $$A\cap B=\{2,3\}.$$ The only element left in $A\setminus B$ is $-1$, since it is outside the natural numbers.`
    },
    sentence: 'この集合の要素は二つです。',
    english: 'This set has two elements.'
  },
  {
    t: 4, jp: '写像', kana: 'しゃぞう', romaji: 'shazō', en: 'Map',
    parts: '写 copy · 像 image',
    note: 'You know 写 from 写真 (しゃしん), a photograph. Picture each input having exactly one image.',
    math: {
      ref: 'Definition 3.1 · p. 24',
      definition: String.raw`A map, or function, $f:X\to Y$ assigns exactly one value $f(x)\in Y$ to every $x\in X$. The set $X$ is its domain and $Y$ is its codomain.`,
      exampleRef: 'Exercise 15 · p. 28',
      example: String.raw`The rule $f_3:\R\to\R$ sends each real number $x$ to $3x+2$. For example, $$f_3(2)=3\cdot2+2=8.$$ Starting with any output $y$, solving $3x+2=y$ recovers the unique input $x=(y-2)/3$.`
    },
    sentence: 'この写像は$2$を$8$に移します。',
    english: 'This map sends $2$ to $8$.'
  },
  {
    t: 4, jp: '線形写像', kana: 'せんけいしゃぞう', romaji: 'senkei shazō', en: 'Linear map',
    parts: '線形 linear · 写像 map',
    note: 'Read this in two chunks. The first is the start of the course name, and the second names the object it describes.',
    math: {
      ref: 'Definition 4.1 · p. 29',
      definition: String.raw`A map $F:\R^n\to\R^m$ is linear if it preserves vector addition and scalar multiplication. For all $u,v\in\R^n$ and $\lambda\in\R$, $$\begin{aligned}F(u+v)&=F(u)+F(v),\\F(\lambda u)&=\lambda F(u).\end{aligned}$$`,
      exampleRef: 'Example 17 (1) · p. 31',
      example: String.raw`Suppose $F$ is linear with $F(e_1)=\left(\begin{smallmatrix}1\\2\end{smallmatrix}\right)$ and $F(e_2)=\left(\begin{smallmatrix}3\\4\end{smallmatrix}\right)$. Write the input as $-e_1+3e_2$. The same coefficients give $$\begin{aligned}F\begin{pmatrix}-1\\3\end{pmatrix}&=-F(e_1)+3F(e_2)\\&=\begin{pmatrix}8\\10\end{pmatrix}.\end{aligned}$$`
    },
    sentence: '線形写像は零ベクトルを零ベクトルに移します。',
    english: 'A linear map sends the zero vector to the zero vector.'
  },
  {
    t: 4, jp: '単射', kana: 'たんしゃ', romaji: 'tansha', en: 'Injective',
    parts: '単 single · 射 shoot',
    note: 'Think of arrows from inputs to outputs. A target gets at most a single arrow. You’ll also find 単 in 単語 (たんご), a word.',
    math: {
      ref: 'Definition 3.4 (i) · p. 25',
      definition: String.raw`A function $f:X\to Y$ is injective if distinct inputs always give distinct outputs. For any $x_1,x_2\in X$, $$x_1\ne x_2\Rightarrow f(x_1)\ne f(x_2).$$`,
      exampleRef: 'Example 15 (1) · p. 25',
      example: String.raw`Let $\mathrm{NU}$ be the set of Nagoya University students. The function $f_1:\mathrm{NU}\to\mathbb N$ assigns each student their student ID. Since two different students cannot have the same ID, this function is injective. Some natural numbers remain unused.`
    },
    sentence: 'この関数は単射ですか。',
    english: 'Is this function injective?'
  },
  {
    t: 4, jp: '全射', kana: 'ぜんしゃ', romaji: 'zensha', en: 'Surjective',
    parts: '全 all · 射 shoot',
    note: 'Imagine arrows reaching all the targets. Remember 全 from 完全 (かんぜん), meaning “complete”.',
    math: {
      ref: 'Definition 3.4 (ii) · p. 25',
      definition: String.raw`A function $f:X\to Y$ is surjective if $\im(f)=Y$. In other words, for every target $y\in Y$ there exists at least one $x\in X$ satisfying $f(x)=y$.`,
      exampleRef: 'Example 15 (2–3) · p. 25',
      example: String.raw`The function $f_2:\R\to\R$ given by $f_2(x)=\sin x$ misses the target $2$. Now restrict sine to $$f_3:[-\pi/2,\pi/2]\to[-1,1].$$ Each target $y\in[-1,1]$ is reached at $x=\arcsin y$, so $f_3$ is surjective.`
    },
    sentence: 'この関数が全射であることを示しましょう。',
    english: 'Let’s show that this function is surjective.'
  },
  {
    t: 4, jp: '全単射', kana: 'ぜんたんしゃ', romaji: 'zentansha', en: 'Bijective',
    parts: '全 all · 単 single · 射 shoot',
    note: 'Read the first two characters together as a memory trick. All targets receive a single arrow each.',
    math: {
      ref: 'Definition 3.4 (iii) · p. 25',
      definition: String.raw`A map $f:X\to Y$ is bijective if it is both injective and surjective. Equivalently, each $y\in Y$ has exactly one preimage $x\in X$.`,
      exampleRef: 'Example 15 (6) · p. 27',
      example: String.raw`For $f_6:\R^2\to\R^2$ with $$f_6(x)=\begin{pmatrix}1&2\\3&4\end{pmatrix}x,$$ solve $f_6(x)=y$ for arbitrary $y\in\R^2$. The reduced system gives $$\begin{aligned}x_1&=-2y_1+y_2,\\x_2&=(3y_1-y_2)/2.\end{aligned}$$ These formulas determine one input for every target, establishing bijectivity.`
    },
    sentence: '単射かつ全射である関数を全単射といいます。',
    english: 'A function that is both injective and surjective is called bijective.'
  },
  {
    t: 4, jp: '単射写像', kana: 'たんしゃしゃぞう', romaji: 'tansha shazō', en: 'Injective map',
    parts: '単射 injective · 写像 map',
    note: 'Say しゃ twice in the middle. The first しゃ is 射, the last character of 単射. The next is 写, the first character of 写像.',
    math: {
      ref: 'Definition 3.4 (i) · p. 25',
      definition: String.raw`An injective map $f:X\to Y$ has at most one preimage for each target. Equivalently, $f(x_1)=f(x_2)$ implies $x_1=x_2$ for any two inputs in $X$.`,
      exampleRef: 'Example 15 (7) · pp. 27–28',
      example: String.raw`Consider $f_7:\R^2\to\R^3$ with $$f_7(x)=\begin{pmatrix}x_1\\x_1+x_2\\x_2-x_1\end{pmatrix}.$$ For any target $y$, the first two entries force $x_1=y_1$ and $x_2=y_2-y_1$. The last requires $2y_1-y_2+y_3=0$. Whenever a solution exists, it is unique.`
    },
    sentence: '単射写像の例を一つ挙げてください。',
    english: 'Please give one example of an injective map.'
  },
  {
    t: 4, jp: '像', kana: 'ぞう', romaji: 'zō', en: 'Image',
    parts: '像 image or statue',
    note: 'At a temple, 仏像 (ぶつぞう) is a Buddhist statue. In class, look for 像 at the end of 写像 (しゃぞう), a map.',
    math: {
      ref: 'Definition 3.2 · p. 24',
      definition: String.raw`The image of $f:X\to Y$ is the set of targets in $Y$ reached by some input in $X$. We write $$\im(f)=\{f(x)\mid x\in X\}.$$`,
      exampleRef: 'Example 15 (5) · p. 26',
      example: String.raw`For arbitrary $b\in\R^2$, solve $$f_5(x)=\begin{pmatrix}1&2\\2&4\end{pmatrix}x=b.$$ The second row is twice the first, so $b_2=2b_1$ is necessary. When it holds, $x_1=b_1$ and $x_2=0$ work. Thus $\im(f_5)$ is exactly the line $b_2=2b_1$.`
    },
    sentence: '$f_5$の像は直線です。',
    english: 'The image of $f_5$ is a line.'
  }
];
