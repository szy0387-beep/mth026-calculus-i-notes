/* Ch4 — Applications of differentiation: 27 original MCQs. */
(function () {
  'use strict';
  const B = [];
  const add = (o) => B.push(o);

  /* 4.1 extrema */
  add({ id: '4.1-1', chapter: 'ch4', section: '4.1', topic: 'Extrema', skill: '临界点',
    prompt: '<span class="math">f(x)=x³−3x</span> 的临界点是',
    options: ['<span class="math">x=±1</span>', '<span class="math">x=0</span>', '<span class="math">x=±√3</span>', '<span class="math">x=3</span>'],
    answer: 0,
    steps: ['<span class="math">f′(x)=3x²−3=3(x−1)(x+1)</span>。', '令 <span class="math">f′=0</span> 得 <span class="math">x=±1</span>。'],
    tip: '临界点是导数为 0 或导数不存在的内点。' });

  add({ id: '4.1-2', chapter: 'ch4', section: '4.1', topic: 'Extrema', skill: '闭区间最值',
    prompt: '<span class="math">f(x)=x²</span> 在 <span class="math">[−1,2]</span> 上的最大值是',
    options: ['<span class="math">4</span>', '<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['临界点 <span class="math">x=0</span>，<span class="math">f(0)=0</span>。', '端点 <span class="math">f(−1)=1</span>，<span class="math">f(2)=4</span>。', '最大值为 4。'],
    tip: '端点常常才是全局最值；必须比较。' });

  add({ id: '4.1-3', chapter: 'ch4', section: '4.1', topic: 'Extrema', skill: '闭区间最值',
    prompt: '<span class="math">f(x)=x³−3x</span> 在 <span class="math">[0,2]</span> 上的最小值是',
    options: ['<span class="math">−2</span>', '<span class="math">0</span>', '<span class="math">2</span>', '<span class="math">−1</span>'],
    answer: 0,
    steps: ['临界点 <span class="math">x=1</span>（<span class="math">x=−1</span> 不在区间内）。', '<span class="math">f(0)=0</span>，<span class="math">f(1)=−2</span>，<span class="math">f(2)=2</span>。', '最小值为 −2。'],
    tip: '先筛掉不在区间内的临界点，再比较。' });

  add({ id: '4.1-4', chapter: 'ch4', section: '4.1', topic: 'Extrema', skill: '不可导临界点',
    prompt: '<span class="math">f(x)=x<sup>2/3</sup></span> 在 <span class="math">[−1,1]</span> 上的最小值是',
    options: ['<span class="math">0</span>', '<span class="math">1</span>', '<span class="math">−1</span>', '不存在'],
    answer: 0,
    steps: ['<span class="math">f′(x)=(2/3)x<sup>−1/3</sup></span>，在 <span class="math">x=0</span> 不存在，是临界点。', '<span class="math">f(0)=0</span>，端点值都为 1。', '最小值为 0。'],
    tip: '导数不存在的点也可能是极值点，别只解 <span class="math">f′=0</span>。' });

  add({ id: '4.1-5', chapter: 'ch4', section: '4.1', topic: 'Extrema', skill: '一阶判别法',
    prompt: '若 <span class="math">f′</span> 在 <span class="math">c</span> 左侧为正、右侧为负，则 <span class="math">f</span> 在 <span class="math">c</span> 处',
    options: ['取得局部最大值', '取得局部最小值', '没有极值', '一定取得全局最大值'],
    answer: 0,
    steps: ['左增右减，函数在 c 处由上升转为下降。', '所以 c 是局部最大值点。'],
    tip: '“先正后负 = 峰；先负后正 = 谷”。' });

  /* 4.2 monotonicity / concavity */
  add({ id: '4.2-1', chapter: 'ch4', section: '4.2', topic: 'Monotonicity', skill: '单调区间',
    prompt: '<span class="math">f(x)=x²−4x</span> 的递增区间是',
    options: ['<span class="math">(2,∞)</span>', '<span class="math">(−∞,2)</span>', '<span class="math">(0,∞)</span>', '<span class="math">(−∞,∞)</span>'],
    answer: 0,
    steps: ['<span class="math">f′(x)=2x−4</span>。', '<span class="math">f′&gt;0 ⇔ x&gt;2</span>。'],
    tip: '单调区间写开区间；顶点在 <span class="math">x=2</span>。' });

  add({ id: '4.2-2', chapter: 'ch4', section: '4.2', topic: 'Monotonicity', skill: '单调区间',
    prompt: '<span class="math">f(x)=x³−3x²</span> 的递减区间是',
    options: ['<span class="math">(0,2)</span>', '<span class="math">(−∞,0)∪(2,∞)</span>', '<span class="math">(2,∞)</span>', '<span class="math">(−2,0)</span>'],
    answer: 0,
    steps: ['<span class="math">f′=3x²−6x=3x(x−2)</span>。', '符号表：<span class="math">x&lt;0</span> 正，<span class="math">0&lt;x&lt;2</span> 负，<span class="math">x&gt;2</span> 正。'],
    tip: '先求根，再画符号表，不要凭图像猜。' });

  add({ id: '4.2-3', chapter: 'ch4', section: '4.2', topic: 'Concavity', skill: '凹凸区间',
    prompt: '<span class="math">f(x)=x³</span> 在 <span class="math">(0,∞)</span> 上',
    options: ['凹向上', '凹向下', '先凹向上再凹向下', '没有凹凸性'],
    answer: 0,
    steps: ['<span class="math">f″=6x</span>。', '当 <span class="math">x&gt;0</span> 时 <span class="math">f″&gt;0</span>，凹向上。'],
    tip: '<span class="math">f″&gt;0</span> 是 concave up，别和“递增”混淆。' });

  add({ id: '4.2-4', chapter: 'ch4', section: '4.2', topic: 'Concavity', skill: '拐点',
    prompt: '<span class="math">f(x)=x⁴−2x²</span> 的拐点横坐标是',
    options: ['<span class="math">x=±1/√3</span>', '<span class="math">x=0</span>', '<span class="math">x=±1</span>', '<span class="math">x=±√3</span>'],
    answer: 0,
    steps: ['<span class="math">f′=4x³−4x</span>，<span class="math">f″=12x²−4</span>。', '令 <span class="math">f″=0</span> 得 <span class="math">x²=1/3</span>。', '两侧 <span class="math">f″</span> 变号，确为拐点。'],
    tip: '拐点是凹凸性改变的点，需验证两侧变号。' });

  add({ id: '4.2-5', chapter: 'ch4', section: '4.2', topic: 'Concavity', skill: '拐点坐标',
    prompt: '<span class="math">f(x)=x³−3x²+1</span> 的拐点是',
    options: ['<span class="math">(1,−1)</span>', '<span class="math">(0,1)</span>', '<span class="math">(2,−3)</span>', '<span class="math">(1,0)</span>'],
    answer: 0,
    steps: ['<span class="math">f″=6x−6</span>，<span class="math">f″=0 ⇒ x=1</span>。', '<span class="math">f(1)=1−3+1=−1</span>。'],
    tip: '拐点要写完整坐标，不能只写 <span class="math">x=1</span>。' });

  /* 4.3 optimization */
  add({ id: '4.3-1', chapter: 'ch4', section: '4.3', topic: 'Optimization', skill: '最大乘积',
    prompt: '两数之和为 20，乘积最大是多少？',
    options: ['<span class="math">100</span>', '<span class="math">99</span>', '<span class="math">400</span>', '<span class="math">50</span>'],
    answer: 0,
    steps: ['设两数 <span class="math">x</span> 和 <span class="math">20−x</span>，<span class="math">P=x(20−x)</span>。', '<span class="math">P′=20−2x=0 ⇒ x=10</span>。', '<span class="math">P=100</span>。'],
    tip: '和固定时乘积最大在相等处取得。' });

  add({ id: '4.3-2', chapter: 'ch4', section: '4.3', topic: 'Optimization', skill: '最小周长',
    prompt: '面积为 100 的矩形，最小周长是多少？',
    options: ['<span class="math">40</span>', '<span class="math">20</span>', '<span class="math">100</span>', '<span class="math">50</span>'],
    answer: 0,
    steps: ['设长 <span class="math">x</span>，宽 <span class="math">100/x</span>，<span class="math">P=2x+200/x</span>。', '<span class="math">P′=2−200/x²=0 ⇒ x=10</span>。', '<span class="math">P=40</span>。'],
    tip: '面积固定时，正方形周长最小。' });

  add({ id: '4.3-3', chapter: 'ch4', section: '4.3', topic: 'Optimization', skill: '开盒最大体积',
    prompt: '12×12 的纸板四角各剪去边长 <span class="math">x</span> 的正方形，折成无盖盒。体积最大时 <span class="math">x=</span>',
    options: ['<span class="math">2</span>', '<span class="math">1</span>', '<span class="math">3</span>', '<span class="math">6</span>'],
    answer: 0,
    steps: ['<span class="math">V=x(12−2x)²</span>，<span class="math">0&lt;x&lt;6</span>。', '<span class="math">V′=(12−2x)(12−6x)</span>，令其为 0 得 <span class="math">x=2</span> 或 6。', '6 使体积为 0，舍去；<span class="math">x=2</span> 时 <span class="math">V=128</span>。'],
    tip: '实际定义域会排除端点；求导后要回到定义域筛选。' });

  add({ id: '4.3-4', chapter: 'ch4', section: '4.3', topic: 'Optimization', skill: '圆柱最小表面积',
    prompt: '圆柱体积 <span class="math">16π</span>，表面积最小时半径 <span class="math">r=</span>',
    options: ['<span class="math">2</span>', '<span class="math">4</span>', '<span class="math">1</span>', '<span class="math">√2</span>'],
    answer: 0,
    steps: ['<span class="math">πr²h=16π ⇒ h=16/r²</span>。', '<span class="math">S=2πr²+2πrh=2πr²+32π/r</span>。', '<span class="math">S′=4πr−32π/r²=0 ⇒ r³=8 ⇒ r=2</span>。'],
    tip: '消元后只剩一个变量，再求导；别忘了定义域 <span class="math">r&gt;0</span>。' });

  /* 4.4 MVT */
  add({ id: '4.4-1', chapter: 'ch4', section: '4.4', topic: 'MVT', skill: 'Rolle 定理',
    prompt: '<span class="math">f(x)=x²−4x</span> 在 <span class="math">[0,4]</span> 上满足 Rolle 定理的 <span class="math">c=</span>',
    options: ['<span class="math">2</span>', '<span class="math">0</span>', '<span class="math">4</span>', '<span class="math">1</span>'],
    answer: 0,
    steps: ['<span class="math">f(0)=f(4)=0</span>。', '<span class="math">f′=2x−4=0 ⇒ x=2∈(0,4)</span>。'],
    tip: 'Rolle 定理要求两端函数值相等。' });

  add({ id: '4.4-2', chapter: 'ch4', section: '4.4', topic: 'MVT', skill: '中值定理',
    prompt: '<span class="math">f(x)=x³</span> 在 <span class="math">[0,2]</span> 上满足 MVT 的 <span class="math">c=</span>',
    options: ['<span class="math">2/√3</span>', '<span class="math">1</span>', '<span class="math">√2</span>', '<span class="math">4/3</span>'],
    answer: 0,
    steps: ['<span class="math">(f(2)−f(0))/(2−0)=8/2=4</span>。', '<span class="math">3c²=4 ⇒ c=2/√3∈(0,2)</span>。'],
    tip: 'MVT 的 c 必须落在开区间内。' });

  add({ id: '4.4-3', chapter: 'ch4', section: '4.4', topic: 'MVT', skill: '根的个数',
    prompt: '<span class="math">x³+x−1=0</span> 的实根个数是',
    options: ['恰好 1 个', '恰好 2 个', '恰好 3 个', '0 个'],
    answer: 0,
    steps: ['<span class="math">f′(x)=3x²+1&gt;0</span>，函数严格递增，最多一个根。', '<span class="math">f(0)=−1</span>，<span class="math">f(1)=1</span>，由 IVT 至少一个根。', '所以恰好一个。'],
    tip: '“严格单调 ⇒ 至多一个根”与 IVT“至少一个根”合起来用。' });

  add({ id: '4.4-4', chapter: 'ch4', section: '4.4', topic: 'MVT', skill: '导数为零',
    prompt: '若 <span class="math">f′(x)=0</span> 在 <span class="math">(a,b)</span> 上恒成立，则 <span class="math">f</span> 在 <span class="math">(a,b)</span> 上',
    options: ['为常数', '严格递增', '严格递减', '一定取得极值'],
    answer: 0,
    steps: ['对任意两点用 MVT：<span class="math">f(x₂)−f(x₁)=f′(c)(x₂−x₁)=0</span>。', '所以任意两点函数值相等，函数为常数。'],
    tip: '这是 MVT 的直接推论，常用于证明恒等式。' });

  /* 4.5 L'Hôpital */
  add({ id: '4.5-1', chapter: 'ch4', section: '4.5', topic: 'Limit', skill: '洛必达 0/0',
    prompt: '<span class="math">lim<sub>x→0</sub> sin x/x=</span>',
    options: ['<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">∞</span>', '不存在'],
    answer: 0,
    steps: ['<span class="math">0/0</span> 型，用洛必达：<span class="math">cos x/1→1</span>。', '也可用核心三角极限直接得 1。'],
    tip: '这是最基础的三角极限，必须记住。' });

  add({ id: '4.5-2', chapter: 'ch4', section: '4.5', topic: 'Limit', skill: '洛必达 0/0',
    prompt: '<span class="math">lim<sub>x→0</sub>(e<sup>x</sup>−1)/x=</span>',
    options: ['<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">e</span>', '<span class="math">∞</span>'],
    answer: 0,
    steps: ['<span class="math">0/0</span> 型，洛必达：<span class="math">e<sup>x</sup>/1→1</span>。'],
    tip: '等价无穷小 <span class="math">e<sup>x</sup>−1~x</span> 也直接给出 1。' });

  add({ id: '4.5-3', chapter: 'ch4', section: '4.5', topic: 'Limit', skill: '洛必达 0/0',
    prompt: '<span class="math">lim<sub>x→0</sub>(1−cos x)/x²=</span>',
    options: ['<span class="math">1/2</span>', '<span class="math">0</span>', '<span class="math">1</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['两次洛必达：<span class="math">sin x/2x→cos x/2→1/2</span>。', '或用 <span class="math">1−cos x~x²/2</span>。'],
    tip: '这是三角极限里最常考的二级结论。' });

  add({ id: '4.5-4', chapter: 'ch4', section: '4.5', topic: 'Limit', skill: '洛必达 ∞/∞',
    prompt: '<span class="math">lim<sub>x→∞</sub> ln x/x=</span>',
    options: ['<span class="math">0</span>', '<span class="math">1</span>', '<span class="math">∞</span>', '不存在'],
    answer: 0,
    steps: ['<span class="math">∞/∞</span> 型，洛必达：<span class="math">(1/x)/1→0</span>。'],
    tip: '对数增长比任何正幂次都慢，这是常用增长阶结论。' });

  add({ id: '4.5-5', chapter: 'ch4', section: '4.5', topic: 'Limit', skill: '洛必达 0/0',
    prompt: '<span class="math">lim<sub>x→0</sub>(tan x−x)/x³=</span>',
    options: ['<span class="math">1/3</span>', '<span class="math">1</span>', '<span class="math">2/3</span>', '<span class="math">0</span>'],
    answer: 0,
    steps: ['两次洛必达：<span class="math">(sec²x−1)/3x²=tan²x/3x²</span>。', '<span class="math">tan x~x</span>，所以极限 <span class="math">=1/3</span>。'],
    tip: '洛必达后出现 <span class="math">tan²x</span>，再用等价替换最快。' });

  /* 4.6 curve analysis */
  add({ id: '4.6-1', chapter: 'ch4', section: '4.6', topic: 'Derivative', skill: '乘积与链式',
    prompt: '<span class="math">f(x)=x²e<sup>x</sup></span>，则 <span class="math">f′(x)=</span>',
    options: ['<span class="math">xe<sup>x</sup>(x+2)</span>', '<span class="math">2xe<sup>x</sup></span>', '<span class="math">x²e<sup>x</sup></span>', '<span class="math">e<sup>x</sup>(x²−2x)</span>'],
    answer: 0,
    steps: ['乘积法则：<span class="math">2xe<sup>x</sup>+x²e<sup>x</sup></span>。', '提取 <span class="math">xe<sup>x</sup></span>：<span class="math">xe<sup>x</sup>(x+2)</span>。'],
    tip: '提公因子后更容易看出驻点 <span class="math">x=0,−2</span>。' });

  add({ id: '4.6-2', chapter: 'ch4', section: '4.6', topic: 'Derivative', skill: '二阶导数',
    prompt: '<span class="math">f(x)=x²e<sup>x</sup></span>，则 <span class="math">f″(x)=</span>',
    options: ['<span class="math">e<sup>x</sup>(x²+4x+2)</span>', '<span class="math">e<sup>x</sup>(x²+2)</span>', '<span class="math">e<sup>x</sup>(x²+2x)</span>', '<span class="math">e<sup>x</sup>(x²+4x)</span>'],
    answer: 0,
    steps: ['<span class="math">f′=e<sup>x</sup>(x²+2x)</span>。', '再求导：<span class="math">e<sup>x</sup>(x²+2x)+e<sup>x</sup>(2x+2)=e<sup>x</sup>(x²+4x+2)</span>。'],
    tip: '二阶导用乘积法则时，两项都含 <span class="math">e<sup>x</sup></span>，可合并。' });

  add({ id: '4.6-3', chapter: 'ch4', section: '4.6', topic: 'Concavity', skill: '拐点',
    prompt: '<span class="math">f(x)=x²e<sup>x</sup></span> 的拐点横坐标是',
    options: ['<span class="math">−2±√2</span>', '<span class="math">0,−2</span>', '<span class="math">±√2</span>', '<span class="math">−1±√3</span>'],
    answer: 0,
    steps: ['<span class="math">f″=e<sup>x</sup>(x²+4x+2)</span>，<span class="math">e<sup>x</sup>&gt;0</span>。', '解 <span class="math">x²+4x+2=0</span>：<span class="math">x=−2±√2</span>。'],
    tip: '指数因子恒正，不影响符号，只解二次方程。' });

  add({ id: '4.6-4', chapter: 'ch4', section: '4.6', topic: 'Tangent', skill: '过原点切线',
    prompt: '<span class="math">f(x)=x²e<sup>x</sup></span> 在 <span class="math">x=0</span> 处的切线是',
    options: ['<span class="math">y=0</span>', '<span class="math">y=x</span>', '<span class="math">y=2x</span>', '<span class="math">y=e x</span>'],
    answer: 0,
    steps: ['<span class="math">f(0)=0</span>，<span class="math">f′(0)=0·e<sup>0</sup>(0+2)=0</span>。', '切线：<span class="math">y−0=0(x−0)</span>，即 <span class="math">y=0</span>。'],
    tip: '斜率为 0 时切线是水平线，不要写成不存在。' });

  window.QB_CH4 = B;
})();
