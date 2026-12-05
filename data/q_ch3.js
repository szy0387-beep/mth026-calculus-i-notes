/* Ch3 — Derivatives: 42 original MCQs. */
(function () {
  'use strict';
  const B = [];

  const add = (o) => B.push(o);

  /* 3.1 definition / differentiability */
  add({ id: '3.1-1', chapter: 'ch3', section: '3.1', topic: 'Derivative', skill: '导数定义',
    prompt: '设 <span class="math">f(x)=x²</span>，用导数定义求 <span class="math">f′(3)</span>。',
    options: ['<span class="math">6</span>', '<span class="math">9</span>', '<span class="math">3</span>', '<span class="math">1/6</span>'],
    answer: 0,
    steps: ['<span class="math">[f(3+h)−f(3)]/h=[(3+h)²−9]/h=(6h+h²)/h=6+h</span>。', '令 <span class="math">h→0</span>，得 <span class="math">6</span>。'],
    tip: '先展开、约去 h，再令 h→0；不要一开始就代 h=0。' });

  add({ id: '3.1-2', chapter: 'ch3', section: '3.1', topic: 'Derivative', skill: '绝对值可导性',
    prompt: '<span class="math">f(x)=|x−2|</span> 在 <span class="math">x=2</span> 处',
    options: ['可导，且导数为 0', '可导，且导数为 1', '不可导，因为左右导数分别为 −1 和 1', '不可导，因为函数不连续'],
    answer: 2,
    steps: ['左导数：<span class="math">|x−2|/(x−2)→−1</span>（<span class="math">x&lt;2</span>）。', '右导数：<span class="math">|x−2|/(x−2)→1</span>（<span class="math">x&gt;2</span>）。', '左右导数不等，所以不可导；但函数在 2 处连续。'],
    tip: '尖点处连续但不可导；左右导数必须相等。' });

  add({ id: '3.1-3', chapter: 'ch3', section: '3.1', topic: 'Derivative', skill: '极限定义的识别',
    prompt: '<span class="math">lim<sub>h→0</sub>[cos h−1]/h</span> 等于',
    options: ['<span class="math">0</span>', '<span class="math">1</span>', '<span class="math">−1</span>', '不存在'],
    answer: 0,
    steps: ['这是 <span class="math">cos x</span> 在 <span class="math">x=0</span> 处的导数定义。', '<span class="math">(cos x)′=−sin x</span>，在 0 处为 <span class="math">0</span>。'],
    tip: '把差商识别成某个函数在某点的导数，比硬算更快。' });

  add({ id: '3.1-4', chapter: 'ch3', section: '3.1', topic: 'Derivative', skill: '可导与连续',
    prompt: '若 <span class="math">f</span> 在 <span class="math">x=a</span> 处可导，则下列一定成立的是',
    options: ['<span class="math">f</span> 在 <span class="math">a</span> 处连续', '<span class="math">f′</span> 在 <span class="math">a</span> 处连续', '<span class="math">f</span> 在 <span class="math">a</span> 处有定义但可以不连续', '<span class="math">f</span> 在 <span class="math">a</span> 的某邻域内可导'],
    answer: 0,
    steps: ['可导的定义蕴含差商极限存在，从而 <span class="math">f(x)→f(a)</span>。', '所以可导 ⇒ 连续。', '逆命题不成立（如 <span class="math">|x|</span> 在 0 点）。'],
    tip: '可导必连续，连续不必可导；这是概念选择题的固定考点。' });

  add({ id: '3.1-5', chapter: 'ch3', section: '3.1', topic: 'Derivative', skill: '垂直切线',
    prompt: '<span class="math">f(x)=x<sup>1/3</sup></span> 在 <span class="math">x=0</span> 处',
    options: ['导数为 0', '导数为 <span class="math">1/3</span>', '导数不存在（垂直切线）', '导数为 3'],
    answer: 2,
    steps: ['差商 <span class="math">[h<sup>1/3</sup>−0]/h=h<sup>−2/3</sup>→∞</span>。', '差商极限不是有限数，所以导数不存在；图像在原点有垂直切线。'],
    tip: '导数不存在有三种常见情形：尖点、垂直切线、间断。' });

  /* 3.2 rules */
  add({ id: '3.2-1', chapter: 'ch3', section: '3.2', topic: 'Derivative', skill: '幂函数求导',
    prompt: '<span class="math">f(x)=x³+2x</span>，则 <span class="math">f′(x)=</span>',
    options: ['<span class="math">3x²+2</span>', '<span class="math">3x²</span>', '<span class="math">x²+2</span>', '<span class="math">3x+2</span>'],
    answer: 0,
    steps: ['逐项求导：<span class="math">(x³)′=3x²</span>，<span class="math">(2x)′=2</span>。', '所以 <span class="math">f′(x)=3x²+2</span>。'],
    tip: '常数项求导为 0；线性项保留系数。' });

  add({ id: '3.2-2', chapter: 'ch3', section: '3.2', topic: 'Derivative', skill: '乘积法则',
    prompt: '<span class="math">f(x)=x²e<sup>x</sup></span>，则 <span class="math">f′(x)=</span>',
    options: ['<span class="math">2xe<sup>x</sup></span>', '<span class="math">e<sup>x</sup>(x²+2x)</span>', '<span class="math">x²e<sup>x</sup></span>', '<span class="math">e<sup>x</sup>(x²−2x)</span>'],
    answer: 1,
    steps: ['乘积法则：<span class="math">(x²)′e<sup>x</sup>+x²(e<sup>x</sup>)′=2xe<sup>x</sup>+x²e<sup>x</sup></span>。', '提取公因子：<span class="math">e<sup>x</sup>(x²+2x)</span>。'],
    tip: '乘积法则有两项，不能只对一项求导。' });

  add({ id: '3.2-3', chapter: 'ch3', section: '3.2', topic: 'Derivative', skill: '商法则',
    prompt: '<span class="math">f(x)=(x+1)/(x−1)</span>，则 <span class="math">f′(x)=</span>',
    options: ['<span class="math">−2/(x−1)²</span>', '<span class="math">2/(x−1)²</span>', '<span class="math">1/(x−1)²</span>', '<span class="math">−1/(x−1)²</span>'],
    answer: 0,
    steps: ['商法则：<span class="math">[(1)(x−1)−(x+1)(1)]/(x−1)²</span>。', '分子 <span class="math">=x−1−x−1=−2</span>。'],
    tip: '分子顺序是“上导下 − 上不导下导”，反了会差一个负号。' });

  add({ id: '3.2-4', chapter: 'ch3', section: '3.2', topic: 'Derivative', skill: '乘积法则求值',
    prompt: '<span class="math">f(x)=x²ln x</span>，则 <span class="math">f′(1)=</span>',
    options: ['<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">2</span>', '<span class="math">−1</span>'],
    answer: 0,
    steps: ['<span class="math">f′(x)=2x ln x+x²·(1/x)=2x ln x+x</span>。', '代入 <span class="math">x=1</span>：<span class="math">0+1=1</span>。'],
    tip: '先化简 <span class="math">x²·(1/x)=x</span>，再代值。' });

  add({ id: '3.2-5', chapter: 'ch3', section: '3.2', topic: 'Tangent', skill: '切线方程',
    prompt: '曲线 <span class="math">y=x²</span> 在 <span class="math">x=3</span> 处的切线是',
    options: ['<span class="math">y=6x−9</span>', '<span class="math">y=6x+9</span>', '<span class="math">y=3x−9</span>', '<span class="math">y=9x−6</span>'],
    answer: 0,
    steps: ['<span class="math">y′=2x</span>，在 3 处斜率为 6。', '切点 <span class="math">(3,9)</span>：<span class="math">y−9=6(x−3)</span>。', '化简 <span class="math">y=6x−9</span>。'],
    tip: '切线方程需要两个东西：切点坐标和该点斜率。' });

  add({ id: '3.2-6', chapter: 'ch3', section: '3.2', topic: 'Derivative', skill: '乘积法则求值',
    prompt: '<span class="math">f(x)=(2x+1)(x²−3)</span>，则 <span class="math">f′(1)=</span>',
    options: ['<span class="math">2</span>', '<span class="math">−2</span>', '<span class="math">6</span>', '<span class="math">4</span>'],
    answer: 0,
    steps: ['<span class="math">f′(x)=2(x²−3)+(2x+1)(2x)</span>。', '代入 1：<span class="math">2(−2)+3·2=2</span>。'],
    tip: '也可以先展开再求导，结果相同；乘积法则更适合结构复杂时。' });

  /* 3.3 chain */
  add({ id: '3.3-1', chapter: 'ch3', section: '3.3', topic: 'Derivative', skill: '链式法则',
    prompt: '<span class="math">d/dx sin(3x)=</span>',
    options: ['<span class="math">cos(3x)</span>', '<span class="math">3cos(3x)</span>', '<span class="math">−3cos(3x)</span>', '<span class="math">3sin(3x)</span>'],
    answer: 1,
    steps: ['外层 <span class="math">sin u</span> 的导数是 <span class="math">cos u</span>。', '内层 <span class="math">u=3x</span> 的导数是 3。', '相乘得 <span class="math">3cos(3x)</span>。'],
    tip: '链式法则 = 外层导数 × 内层导数。' });

  add({ id: '3.3-2', chapter: 'ch3', section: '3.3', topic: 'Derivative', skill: '指数复合',
    prompt: '<span class="math">d/dx e<sup>x²</sup>=</span>',
    options: ['<span class="math">e<sup>x²</sup></span>', '<span class="math">2xe<sup>x²</sup></span>', '<span class="math">x²e<sup>x²</sup></span>', '<span class="math">2e<sup>x²</sup></span>'],
    answer: 1,
    steps: ['外层 <span class="math">e<sup>u</sup></span> 的导数还是 <span class="math">e<sup>u</sup></span>。', '内层 <span class="math">x²</span> 的导数是 <span class="math">2x</span>。'],
    tip: '<span class="math">e<sup>x²</sup></span> 与 <span class="math">e<sup>2x</sup></span> 不同：前者要乘 <span class="math">2x</span>。' });

  add({ id: '3.3-3', chapter: 'ch3', section: '3.3', topic: 'Derivative', skill: '对数复合',
    prompt: '<span class="math">d/dx ln(x²+1)=</span>',
    options: ['<span class="math">1/(x²+1)</span>', '<span class="math">2x/(x²+1)</span>', '<span class="math">2x</span>', '<span class="math">1/(2x)</span>'],
    answer: 1,
    steps: ['<span class="math">(ln u)′=u′/u</span>。', '<span class="math">u=x²+1</span>，<span class="math">u′=2x</span>。'],
    tip: '对数复合的答案永远是“内层导数 / 内层”。' });

  add({ id: '3.3-4', chapter: 'ch3', section: '3.3', topic: 'Derivative', skill: '根式复合',
    prompt: '<span class="math">d/dx √(x²+1)=</span>',
    options: ['<span class="math">x/√(x²+1)</span>', '<span class="math">1/√(x²+1)</span>', '<span class="math">2x/√(x²+1)</span>', '<span class="math">√(x²+1)/x</span>'],
    answer: 0,
    steps: ['写成 <span class="math">(x²+1)<sup>1/2</sup></span>。', '求导：<span class="math">(1/2)(x²+1)<sup>−1/2</sup>·2x</span>。', '化简得 <span class="math">x/√(x²+1)</span>。'],
    tip: '根式先写成分数指数，链式法则更清楚。' });

  add({ id: '3.3-5', chapter: 'ch3', section: '3.3', topic: 'Derivative', skill: '幂复合',
    prompt: '<span class="math">d/dx (2x+1)<sup>5</sup>=</span>',
    options: ['<span class="math">5(2x+1)<sup>4</sup></span>', '<span class="math">10(2x+1)<sup>4</sup></span>', '<span class="math">2(2x+1)<sup>4</sup></span>', '<span class="math">10(2x+1)<sup>5</sup></span>'],
    answer: 1,
    steps: ['外层 <span class="math">u<sup>5</sup></span> 的导数是 <span class="math">5u<sup>4</sup></span>。', '内层导数 2。', '相乘得 <span class="math">10(2x+1)<sup>4</sup></span>。'],
    tip: '不要漏乘内层系数 2。' });

  add({ id: '3.3-6', chapter: 'ch3', section: '3.3', topic: 'Derivative', skill: '三角平方',
    prompt: '<span class="math">d/dx sin²x=</span>',
    options: ['<span class="math">2sin x</span>', '<span class="math">sin2x</span>', '<span class="math">cos²x</span>', '<span class="math">2cos x</span>'],
    answer: 1,
    steps: ['<span class="math">sin²x=(sin x)²</span>，链式：<span class="math">2sin x·cos x</span>。', '由二倍角公式等于 <span class="math">sin2x</span>。'],
    tip: '结果写成 <span class="math">sin2x</span> 更简洁，也便于求二阶导。' });

  /* 3.4 exp/log */
  add({ id: '3.4-1', chapter: 'ch3', section: '3.4', topic: 'Derivative', skill: '一般指数',
    prompt: '<span class="math">d/dx 2<sup>x</sup>=</span>',
    options: ['<span class="math">2<sup>x</sup></span>', '<span class="math">2<sup>x</sup> ln2</span>', '<span class="math">x2<sup>x−1</sup></span>', '<span class="math">2<sup>x</sup>/ln2</span>'],
    answer: 1,
    steps: ['公式 <span class="math">(a<sup>x</sup>)′=a<sup>x</sup> ln a</span>。', '取 <span class="math">a=2</span> 得 <span class="math">2<sup>x</sup> ln2</span>。'],
    tip: '一般指数函数的导数必须带 <span class="math">ln a</span>；只有 <span class="math">e<sup>x</sup></span> 不带。' });

  add({ id: '3.4-2', chapter: 'ch3', section: '3.4', topic: 'Derivative', skill: '对数复合',
    prompt: '<span class="math">d/dx ln(3x)=</span>',
    options: ['<span class="math">1/(3x)</span>', '<span class="math">3/x</span>', '<span class="math">1/x</span>', '<span class="math">ln3/x</span>'],
    answer: 2,
    steps: ['链式：<span class="math">(1/(3x))·3=1/x</span>。', '也可先化简 <span class="math">ln(3x)=ln3+lnx</span>，导数为 <span class="math">1/x</span>。'],
    tip: '常数因子在 log 里可拆成常数项，求导后消失。' });

  add({ id: '3.4-3', chapter: 'ch3', section: '3.4', topic: 'Derivative', skill: '幂指函数',
    prompt: '<span class="math">f(x)=x<sup>x</sup></span>（<span class="math">x&gt;0</span>），则 <span class="math">f′(1)=</span>',
    options: ['<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">e</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['取对数：<span class="math">ln f=x ln x</span>。', '求导：<span class="math">f′/f=ln x+1</span>。', '所以 <span class="math">f′=x<sup>x</sup>(lnx+1)</span>，在 1 处为 <span class="math">1·(0+1)=1</span>。'],
    tip: '底和指数都含 x，必须用对数求导。' });

  add({ id: '3.4-4', chapter: 'ch3', section: '3.4', topic: 'Derivative', skill: '换底对数',
    prompt: '<span class="math">d/dx log<sub>10</sub>x=</span>',
    options: ['<span class="math">1/x</span>', '<span class="math">1/(x ln10)</span>', '<span class="math">ln10/x</span>', '<span class="math">10/x</span>'],
    answer: 1,
    steps: ['<span class="math">log<sub>10</sub>x=ln x/ln10</span>。', '求导得 <span class="math">(1/x)/ln10=1/(x ln10)</span>。'],
    tip: '换底后常数 <span class="math">1/ln10</span> 保留。' });

  add({ id: '3.4-5', chapter: 'ch3', section: '3.4', topic: 'Derivative', skill: '指数链式',
    prompt: '<span class="math">d/dx e<sup>sin x</sup>=</span>',
    options: ['<span class="math">e<sup>sin x</sup></span>', '<span class="math">e<sup>cos x</sup></span>', '<span class="math">cos x·e<sup>sin x</sup></span>', '<span class="math">−cos x·e<sup>sin x</sup></span>'],
    answer: 2,
    steps: ['外层 <span class="math">e<sup>u</sup></span> 导数仍为 <span class="math">e<sup>u</sup></span>。', '内层 <span class="math">sin x</span> 导数为 <span class="math">cos x</span>。'],
    tip: '指数上的函数要求导，乘以它作为因子。' });

  /* 3.5 inverse trig */
  add({ id: '3.5-1', chapter: 'ch3', section: '3.5', topic: 'Derivative', skill: 'arcsin 链式',
    prompt: '<span class="math">d/dx arcsin(2x)=</span>',
    options: ['<span class="math">2/√(1−4x²)</span>', '<span class="math">1/√(1−4x²)</span>', '<span class="math">2/√(1−2x²)</span>', '<span class="math">−2/√(1−4x²)</span>'],
    answer: 0,
    steps: ['公式 <span class="math">(arcsin u)′=u′/√(1−u²)</span>。', '<span class="math">u=2x</span>，<span class="math">u′=2</span>，<span class="math">u²=4x²</span>。'],
    tip: '内层系数 2 要乘，根号里是 <span class="math">(2x)²</span> 不是 <span class="math">2x²</span>。' });

  add({ id: '3.5-2', chapter: 'ch3', section: '3.5', topic: 'Derivative', skill: 'arctan 链式',
    prompt: '<span class="math">d/dx arctan(x²)=</span>',
    options: ['<span class="math">1/(1+x⁴)</span>', '<span class="math">2x/(1+x⁴)</span>', '<span class="math">2x/(1+x²)</span>', '<span class="math">1/(1+x²)</span>'],
    answer: 1,
    steps: ['<span class="math">(arctan u)′=u′/(1+u²)</span>。', '<span class="math">u=x²</span>，<span class="math">u′=2x</span>，<span class="math">u²=x⁴</span>。'],
    tip: '<span class="math">(x²)²=x⁴</span>，不要写成 <span class="math">x²</span>。' });

  add({ id: '3.5-3', chapter: 'ch3', section: '3.5', topic: 'Derivative', skill: 'arccos 求值',
    prompt: '<span class="math">f(x)=arccos x</span>，则 <span class="math">f′(0)=</span>',
    options: ['<span class="math">1</span>', '<span class="math">−1</span>', '<span class="math">0</span>', '不存在'],
    answer: 1,
    steps: ['<span class="math">f′(x)=−1/√(1−x²)</span>。', '代入 0 得 <span class="math">−1</span>。'],
    tip: 'arccos 的导数带负号。' });

  add({ id: '3.5-4', chapter: 'ch3', section: '3.5', topic: 'Derivative', skill: 'arctan 求值',
    prompt: '<span class="math">f(x)=arctan x</span>，则 <span class="math">f′(1)=</span>',
    options: ['<span class="math">1/2</span>', '<span class="math">1</span>', '<span class="math">π/4</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['<span class="math">f′(x)=1/(1+x²)</span>。', '代入 1：<span class="math">1/2</span>。'],
    tip: '<span class="math">arctan 1=π/4</span> 是函数值，不是导数值。' });

  add({ id: '3.5-5', chapter: 'ch3', section: '3.5', topic: 'Derivative', skill: '反三角恒等式',
    prompt: '<span class="math">d/dx[arcsin x+arccos x]=</span>',
    options: ['<span class="math">0</span>', '<span class="math">2/√(1−x²)</span>', '<span class="math">1</span>', '<span class="math">π/2</span>'],
    answer: 0,
    steps: ['两个导数分别为 <span class="math">1/√(1−x²)</span> 和 <span class="math">−1/√(1−x²)</span>。', '相加为 0，与恒等式 <span class="math">arcsin x+arccos x=π/2</span> 一致。'],
    tip: '常数函数导数为 0；这也是检验反三角导数符号的方法。' });

  /* 3.6 implicit */
  add({ id: '3.6-1', chapter: 'ch3', section: '3.6', topic: 'Implicit', skill: '隐函数求导',
    prompt: '<span class="math">x²+y²=25</span>，则 <span class="math">y′=</span>',
    options: ['<span class="math">−x/y</span>', '<span class="math">x/y</span>', '<span class="math">−2x/2y</span> 但不能再化简', '<span class="math">−y/x</span>'],
    answer: 0,
    steps: ['两边求导：<span class="math">2x+2y y′=0</span>。', '解出 <span class="math">y′=−x/y</span>。'],
    tip: '对 <span class="math">y²</span> 求导要乘 <span class="math">y′</span>。' });

  add({ id: '3.6-2', chapter: 'ch3', section: '3.6', topic: 'Implicit', skill: '隐函数求导',
    prompt: '<span class="math">xy=1</span>，则 <span class="math">y′=</span>',
    options: ['<span class="math">−y/x</span>', '<span class="math">y/x</span>', '<span class="math">−x/y</span>', '<span class="math">1/x²</span>'],
    answer: 0,
    steps: ['乘积法则：<span class="math">y+xy′=0</span>。', '所以 <span class="math">y′=−y/x</span>；也可由 <span class="math">y=1/x</span> 得 <span class="math">−1/x²=−y/x</span>。'],
    tip: '两种方法结果一致，可用来验算。' });

  add({ id: '3.6-3', chapter: 'ch3', section: '3.6', topic: 'Implicit', skill: '隐函数代点',
    prompt: '曲线 <span class="math">x²+xy=3</span> 在点 <span class="math">(1,2)</span> 处的切线斜率是',
    options: ['<span class="math">−4</span>', '<span class="math">4</span>', '<span class="math">−2</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['求导：<span class="math">2x+y+xy′=0</span>。', '代入 <span class="math">(1,2)</span>：<span class="math">2+2+y′=0</span>。', '所以 <span class="math">y′=−4</span>。'],
    tip: '先求导再代点；代入后只剩一个未知数。' });

  add({ id: '3.6-4', chapter: 'ch3', section: '3.6', topic: 'Implicit', skill: '隐函数代点',
    prompt: '<span class="math">y²=x³</span> 在 <span class="math">(1,1)</span> 处的 <span class="math">y′=</span>',
    options: ['<span class="math">3/2</span>', '<span class="math">2/3</span>', '<span class="math">3</span>', '<span class="math">1/2</span>'],
    answer: 0,
    steps: ['求导：<span class="math">2y y′=3x²</span>。', '代入 <span class="math">(1,1)</span>：<span class="math">2y′=3</span>。'],
    tip: '解出 <span class="math">y′</span> 后再代点，或先代点再解，均可。' });

  add({ id: '3.6-5', chapter: 'ch3', section: '3.6', topic: 'Implicit', skill: '隐函数代点',
    prompt: '<span class="math">x³+y³=6xy</span> 在 <span class="math">(3,3)</span> 处的切线斜率是',
    options: ['<span class="math">−1</span>', '<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">−3</span>'],
    answer: 0,
    steps: ['求导：<span class="math">3x²+3y²y′=6y+6xy′</span>。', '代入 <span class="math">(3,3)</span>：<span class="math">27+27y′=18+18y′</span>。', '所以 <span class="math">9y′=−9</span>，<span class="math">y′=−1</span>。'],
    tip: '两边都要用乘积法则处理 <span class="math">xy</span> 项。' });

  /* 3.7 related rates */
  add({ id: '3.7-1', chapter: 'ch3', section: '3.7', topic: 'Related rates', skill: '圆面积',
    prompt: '圆半径以 <span class="math">2 cm/s</span> 增大，当 <span class="math">r=5 cm</span> 时面积增长速度是',
    options: ['<span class="math">20π cm²/s</span>', '<span class="math">10π cm²/s</span>', '<span class="math">25π cm²/s</span>', '<span class="math">4π cm²/s</span>'],
    answer: 0,
    steps: ['<span class="math">A=πr²</span>，求导 <span class="math">dA/dt=2πr·dr/dt</span>。', '代入 <span class="math">r=5</span>，<span class="math">dr/dt=2</span>：<span class="math">20π</span>。'],
    tip: '先对时间求导，再代入瞬时值。' });

  add({ id: '3.7-2', chapter: 'ch3', section: '3.7', topic: 'Related rates', skill: '正方形面积',
    prompt: '正方形边长以 <span class="math">0.5 cm/s</span> 增大，当边长 <span class="math">10 cm</span> 时面积增长速度是',
    options: ['<span class="math">10 cm²/s</span>', '<span class="math">5 cm²/s</span>', '<span class="math">20 cm²/s</span>', '<span class="math">100 cm²/s</span>'],
    answer: 0,
    steps: ['<span class="math">A=s²</span>，<span class="math">dA/dt=2s·ds/dt</span>。', '代入：<span class="math">2·10·0.5=10</span>。'],
    tip: '单位是 cm²/s；数量级要合理。' });

  add({ id: '3.7-3', chapter: 'ch3', section: '3.7', topic: 'Related rates', skill: '梯子滑动',
    prompt: '13 ft 梯子靠墙，底端离墙 5 ft 且以 <span class="math">2 ft/s</span> 向外滑，顶端下滑速度是',
    options: ['<span class="math">5/6 ft/s</span>', '<span class="math">6/5 ft/s</span>', '<span class="math">2 ft/s</span>', '<span class="math">10/13 ft/s</span>'],
    answer: 0,
    steps: ['<span class="math">x²+y²=169</span>，<span class="math">2x dx/dt+2y dy/dt=0</span>。', '<span class="math">x=5</span>，<span class="math">y=12</span>，<span class="math">dx/dt=2</span>：<span class="math">10+12dy/dt=0</span>。', '<span class="math">dy/dt=−5/6</span>，下滑速度为 <span class="math">5/6</span>。'],
    tip: '负号表示高度减小；题目问“速度”时取正。' });

  add({ id: '3.7-4', chapter: 'ch3', section: '3.7', topic: 'Related rates', skill: '立方体',
    prompt: '立方体体积以 <span class="math">2 cm³/s</span> 增大，当边长 <span class="math">3 cm</span> 时表面积增长速度是',
    options: ['<span class="math">8/3 cm²/s</span>', '<span class="math">4 cm²/s</span>', '<span class="math">2/3 cm²/s</span>', '<span class="math">12 cm²/s</span>'],
    answer: 0,
    steps: ['<span class="math">V=s³</span>，<span class="math">dV/dt=3s² ds/dt</span>：<span class="math">2=27 ds/dt</span>，<span class="math">ds/dt=2/27</span>。', '<span class="math">S=6s²</span>，<span class="math">dS/dt=12s ds/dt=12·3·2/27=8/3</span>。'],
    tip: '先由体积关系求 <span class="math">ds/dt</span>，再代入表面积关系。' });

  add({ id: '3.7-5', chapter: 'ch3', section: '3.7', topic: 'Related rates', skill: '球体积',
    prompt: '气球体积以 <span class="math">100 cm³/s</span> 增大，当半径 <span class="math">5 cm</span> 时半径增长速度是',
    options: ['<span class="math">1/π cm/s</span>', '<span class="math">1/(4π) cm/s</span>', '<span class="math">4π cm/s</span>', '<span class="math">5 cm/s</span>'],
    answer: 0,
    steps: ['<span class="math">V=(4/3)πr³</span>，<span class="math">dV/dt=4πr² dr/dt</span>。', '<span class="math">100=4π·25·dr/dt=100π dr/dt</span>。', '<span class="math">dr/dt=1/π</span>。'],
    tip: '球体积公式的导数系数是 <span class="math">4πr²</span>，正好是表面积。' });

  /* 3.8 higher derivatives / tangent-normal */
  add({ id: '3.8-1', chapter: 'ch3', section: '3.8', topic: 'Derivative', skill: '二阶导数',
    prompt: '<span class="math">f(x)=x³</span>，则 <span class="math">f″(1)=</span>',
    options: ['<span class="math">6</span>', '<span class="math">3</span>', '<span class="math">1</span>', '<span class="math">0</span>'],
    answer: 0,
    steps: ['<span class="math">f′=3x²</span>。', '<span class="math">f″=6x</span>，在 1 处为 6。'],
    tip: '二阶导数是求两次导，不是把一阶导数平方。' });

  add({ id: '3.8-2', chapter: 'ch3', section: '3.8', topic: 'Tangent', skill: '切线方程',
    prompt: '曲线 <span class="math">y=e<sup>x</sup></span> 在 <span class="math">x=0</span> 处的切线是',
    options: ['<span class="math">y=x+1</span>', '<span class="math">y=x</span>', '<span class="math">y=e x</span>', '<span class="math">y=1</span>'],
    answer: 0,
    steps: ['切点 <span class="math">(0,1)</span>，斜率 <span class="math">e<sup>0</sup>=1</span>。', '<span class="math">y−1=1(x−0)</span>，即 <span class="math">y=x+1</span>。'],
    tip: '指数函数在 0 处的切线是常用结论，值得记住。' });

  add({ id: '3.8-3', chapter: 'ch3', section: '3.8', topic: 'Tangent', skill: '法线方程',
    prompt: '曲线 <span class="math">y=x²</span> 在 <span class="math">(1,1)</span> 处的法线是',
    options: ['<span class="math">y=−x/2+3/2</span>', '<span class="math">y=2x−1</span>', '<span class="math">y=−2x+3</span>', '<span class="math">y=x/2+1/2</span>'],
    answer: 0,
    steps: ['切线斜率 <span class="math">2</span>，法线斜率 <span class="math">−1/2</span>。', '<span class="math">y−1=−(1/2)(x−1)</span>，化简得 <span class="math">y=−x/2+3/2</span>。'],
    tip: '法线斜率是切线斜率的负倒数。' });

  add({ id: '3.8-4', chapter: 'ch3', section: '3.8', topic: 'Derivative', skill: '高阶导数',
    prompt: '<span class="math">f(x)=x⁴</span>，则 <span class="math">f‴(1)=</span>',
    options: ['<span class="math">24</span>', '<span class="math">12</span>', '<span class="math">4</span>', '<span class="math">6</span>'],
    answer: 0,
    steps: ['<span class="math">f′=4x³</span>，<span class="math">f″=12x²</span>，<span class="math">f‴=24x</span>。', '在 1 处为 24。'],
    tip: '逐次求导，别跳步。' });

  add({ id: '3.8-5', chapter: 'ch3', section: '3.8', topic: 'Tangent', skill: '切线方程',
    prompt: '曲线 <span class="math">y=ln x</span> 在 <span class="math">x=e</span> 处的切线是',
    options: ['<span class="math">y=x/e</span>', '<span class="math">y=x−e</span>', '<span class="math">y=x/e+1</span>', '<span class="math">y=e x−e²</span>'],
    answer: 0,
    steps: ['切点 <span class="math">(e,1)</span>，斜率 <span class="math">1/e</span>。', '<span class="math">y−1=(1/e)(x−e)</span>。', '化简 <span class="math">y=x/e−1+1=x/e</span>。'],
    tip: '化简后常数项抵消，切线正好过原点。' });

  window.QB_CH3 = B;
})();
