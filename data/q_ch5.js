/* Ch5 — The definite integral: 34 original MCQs. */
(function () {
  'use strict';
  const B = [];
  const add = (o) => B.push(o);

  /* 5.1 Riemann */
  add({ id: '5.1-1', chapter: 'ch5', section: '5.1', topic: 'Integral', skill: '定积分计算',
    prompt: '<span class="math">∫<sub>0</sub><sup>1</sup> x dx=</span>',
    options: ['<span class="math">1/2</span>', '<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['原函数 <span class="math">x²/2</span>。', '代入上下限：<span class="math">1/2−0=1/2</span>。'],
    tip: '这是“三角形面积”<span class="math">1·1/2</span>，可用几何验算。' });

  add({ id: '5.1-2', chapter: 'ch5', section: '5.1', topic: 'Integral', skill: '定积分计算',
    prompt: '<span class="math">∫<sub>0</sub><sup>2</sup>(2x+1)dx=</span>',
    options: ['<span class="math">6</span>', '<span class="math">4</span>', '<span class="math">8</span>', '<span class="math">5</span>'],
    answer: 0,
    steps: ['原函数 <span class="math">x²+x</span>。', '代入：<span class="math">(4+2)−0=6</span>。'],
    tip: '逐项积分，常数项也会产生贡献。' });

  add({ id: '5.1-3', chapter: 'ch5', section: '5.1', topic: 'Integral', skill: '黎曼和',
    prompt: '用右端点黎曼和求 <span class="math">∫<sub>0</sub><sup>1</sup>x²dx</span>，结果是',
    options: ['<span class="math">1/3</span>', '<span class="math">1/2</span>', '<span class="math">1/4</span>', '<span class="math">2/3</span>'],
    answer: 0,
    steps: ['<span class="math">Σ(i/n)²(1/n)=(1/n³)·n(n+1)(2n+1)/6</span>。', '令 <span class="math">n→∞</span>，得 <span class="math">1/3</span>。'],
    tip: '黎曼和的结果应与 FTC 计算一致，可互相验算。' });

  add({ id: '5.1-4', chapter: 'ch5', section: '5.1', topic: 'Integral', skill: '带符号面积',
    prompt: '<span class="math">∫<sub>0</sub><sup>π</sup>sin x dx=</span>',
    options: ['<span class="math">2</span>', '<span class="math">0</span>', '<span class="math">π</span>', '<span class="math">1</span>'],
    answer: 0,
    steps: ['原函数 <span class="math">−cos x</span>。', '代入：<span class="math">−cosπ−(−cos0)=1+1=2</span>。'],
    tip: '在 <span class="math">[0,π]</span> 上正弦为正，定积分等于几何面积。' });

  /* 5.2 properties */
  add({ id: '5.2-1', chapter: 'ch5', section: '5.2', topic: 'Integral', skill: '常数积分',
    prompt: '<span class="math">∫<sub>1</sub><sup>3</sup>5 dx=</span>',
    options: ['<span class="math">10</span>', '<span class="math">5</span>', '<span class="math">15</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['常数积分 = 常数 × 区间长度。', '<span class="math">5·(3−1)=10</span>。'],
    tip: '不要写成 5；常数项也要乘区间长度。' });

  add({ id: '5.2-2', chapter: 'ch5', section: '5.2', topic: 'Integral', skill: '区间可加',
    prompt: '<span class="math">∫<sub>0</sub><sup>2</sup>f=3</span>，<span class="math">∫<sub>0</sub><sup>1</sup>f=1</span>，则 <span class="math">∫<sub>1</sub><sup>2</sup>f=</span>',
    options: ['<span class="math">2</span>', '<span class="math">4</span>', '<span class="math">3</span>', '<span class="math">−2</span>'],
    answer: 0,
    steps: ['<span class="math">∫<sub>0</sub><sup>2</sup>=∫<sub>0</sub><sup>1</sup>+∫<sub>1</sub><sup>2</sup></span>。', '所以 <span class="math">∫<sub>1</sub><sup>2</sup>=3−1=2</span>。'],
    tip: '区间可加性是“整体减部分”的工具。' });

  add({ id: '5.2-3', chapter: 'ch5', section: '5.2', topic: 'Integral', skill: '反向积分',
    prompt: '<span class="math">∫<sub>2</sub><sup>5</sup>f=−4</span>，则 <span class="math">∫<sub>5</sub><sup>2</sup>f=</span>',
    options: ['<span class="math">4</span>', '<span class="math">−4</span>', '<span class="math">0</span>', '<span class="math">8</span>'],
    answer: 0,
    steps: ['交换上下限变号：<span class="math">∫<sub>5</sub><sup>2</sup> f=−∫<sub>2</sub><sup>5</sup> f=4</span>。'],
    tip: '上下限颠倒要加负号。' });

  add({ id: '5.2-4', chapter: 'ch5', section: '5.2', topic: 'Integral', skill: '线性性质',
    prompt: '<span class="math">∫<sub>0</sub><sup>1</sup>f=5</span>，则 <span class="math">∫<sub>0</sub><sup>1</sup>(3f+2)dx=</span>',
    options: ['<span class="math">17</span>', '<span class="math">15</span>', '<span class="math">7</span>', '<span class="math">21</span>'],
    answer: 0,
    steps: ['<span class="math">3∫<sub>0</sub><sup>1</sup> f+∫<sub>0</sub><sup>1</sup> 2dx=15+2</span>。', '结果为 17。'],
    tip: '常数项 2 的积分是 <span class="math">2·1=2</span>。' });

  add({ id: '5.2-5', chapter: 'ch5', section: '5.2', topic: 'Integral', skill: '奇函数对称',
    prompt: '<span class="math">∫<sub>−1</sub><sup>1</sup>x³dx=</span>',
    options: ['<span class="math">0</span>', '<span class="math">1/2</span>', '<span class="math">2</span>', '<span class="math">1/4</span>'],
    answer: 0,
    steps: ['<span class="math">x³</span> 是奇函数，区间关于原点对称。', '所以积分为 0。'],
    tip: '奇函数在对称区间上的积分为 0，先看奇偶性能省时间。' });

  /* 5.3 FTC 1 */
  add({ id: '5.3-1', chapter: 'ch5', section: '5.3', topic: 'FTC', skill: '变上限求导',
    prompt: '<span class="math">d/dx∫<sub>0</sub><sup>x</sup>sin t dt=</span>',
    options: ['<span class="math">sin x</span>', '<span class="math">cos x</span>', '<span class="math">−cos x</span>', '<span class="math">1</span>'],
    answer: 0,
    steps: ['FTC 1：变上限积分对上限求导等于被积函数在上限的值。', '所以结果为 <span class="math">sin x</span>。'],
    tip: '不需要先积分再求导。' });

  add({ id: '5.3-2', chapter: 'ch5', section: '5.3', topic: 'FTC', skill: '链式上限',
    prompt: '<span class="math">d/dx∫<sub>0</sub><sup>x²</sup>t dt=</span>',
    options: ['<span class="math">2x³</span>', '<span class="math">x²</span>', '<span class="math">2x</span>', '<span class="math">x⁴/2</span>'],
    answer: 0,
    steps: ['被积函数在上限处为 <span class="math">x²</span>。', '上限导数 <span class="math">2x</span>。', '相乘得 <span class="math">2x³</span>。'],
    tip: '上限是函数时要乘链式因子。' });

  add({ id: '5.3-3', chapter: 'ch5', section: '5.3', topic: 'FTC', skill: '下限为变量',
    prompt: '<span class="math">d/dx∫<sub>x</sub><sup>1</sup>t²dt=</span>',
    options: ['<span class="math">−x²</span>', '<span class="math">x²</span>', '<span class="math">1−x²</span>', '<span class="math">−2x</span>'],
    answer: 0,
    steps: ['先交换上下限：<span class="math">∫<sub>x</sub><sup>1</sup>=−∫<sub>1</sub><sup>x</sup></span>。', '求导得 <span class="math">−x²</span>。'],
    tip: '下限是变量时先翻成上限，或直接记公式带负号。' });

  add({ id: '5.3-4', chapter: 'ch5', section: '5.3', topic: 'FTC', skill: '变上限求导',
    prompt: '<span class="math">d/dx∫<sub>0</sub><sup>x</sup>e<sup>t²</sup>dt=</span>',
    options: ['<span class="math">e<sup>x²</sup></span>', '<span class="math">2xe<sup>x²</sup></span>', '<span class="math">e<sup>x²</sup>/2x</span>', '<span class="math">e<sup>x</sup></span>'],
    answer: 0,
    steps: ['上限就是 <span class="math">x</span>，无链式因子。', '直接代入上限：<span class="math">e<sup>x²</sup></span>。'],
    tip: '<span class="math">e<sup>t²</sup></span> 没有初等原函数，但求导不需要积分。' });

  add({ id: '5.3-5', chapter: 'ch5', section: '5.3', topic: 'FTC', skill: '双变量上限',
    prompt: '<span class="math">d/dx∫<sub>x²</sub><sup>x³</sup>f(t)dt=</span>',
    options: ['<span class="math">3x²f(x³)−2xf(x²)</span>', '<span class="math">f(x³)−f(x²)</span>', '<span class="math">3x²f(x³)+2xf(x²)</span>', '<span class="math">f(x³)·f(x²)</span>'],
    answer: 0,
    steps: ['上限贡献 <span class="math">f(x³)·3x²</span>。', '下限贡献 <span class="math">−f(x²)·2x</span>。'],
    tip: '上下限都是函数时，两项相减，别漏负号。' });

  /* 5.4 FTC 2 */
  add({ id: '5.4-1', chapter: 'ch5', section: '5.4', topic: 'Integral', skill: '幂函数积分',
    prompt: '<span class="math">∫<sub>0</sub><sup>1</sup>x²dx=</span>',
    options: ['<span class="math">1/3</span>', '<span class="math">1/2</span>', '<span class="math">1</span>', '<span class="math">2/3</span>'],
    answer: 0,
    steps: ['原函数 <span class="math">x³/3</span>。', '代入得 <span class="math">1/3</span>。'],
    tip: '幂函数积分指数加一、除以新指数。' });

  add({ id: '5.4-2', chapter: 'ch5', section: '5.4', topic: 'Integral', skill: '负幂积分',
    prompt: '<span class="math">∫<sub>1</sub><sup>2</sup>x<sup>−2</sup>dx=</span>',
    options: ['<span class="math">1/2</span>', '<span class="math">1</span>', '<span class="math">−1/2</span>', '<span class="math">3/2</span>'],
    answer: 0,
    steps: ['原函数 <span class="math">−x<sup>−1</sup>=−1/x</span>。', '代入：<span class="math">(−1/2)−(−1)=1/2</span>。'],
    tip: '负幂的积分仍是负幂，注意负号。' });

  add({ id: '5.4-3', chapter: 'ch5', section: '5.4', topic: 'Integral', skill: '三角积分',
    prompt: '<span class="math">∫<sub>0</sub><sup>π/2</sup>cos x dx=</span>',
    options: ['<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">π/2</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['原函数 <span class="math">sin x</span>。', '<span class="math">sin(π/2)−sin0=1</span>。'],
    tip: '余弦在 <span class="math">[0,π/2]</span> 上为正，面积为 1。' });

  add({ id: '5.4-4', chapter: 'ch5', section: '5.4', topic: 'Integral', skill: '根式积分',
    prompt: '<span class="math">∫<sub>1</sub><sup>4</sup>√x dx=</span>',
    options: ['<span class="math">14/3</span>', '<span class="math">7/3</span>', '<span class="math">16/3</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['原函数 <span class="math">(2/3)x<sup>3/2</sup></span>。', '代入：<span class="math">(2/3)(8−1)=14/3</span>。'],
    tip: '<span class="math">4<sup>3/2</sup>=8</span>，不是 6。' });

  add({ id: '5.4-5', chapter: 'ch5', section: '5.4', topic: 'Integral', skill: '指数积分',
    prompt: '<span class="math">∫<sub>0</sub><sup>1</sup>e<sup>2x</sup>dx=</span>',
    options: ['<span class="math">(e²−1)/2</span>', '<span class="math">e²−1</span>', '<span class="math">e²/2</span>', '<span class="math">2(e²−1)</span>'],
    answer: 0,
    steps: ['原函数 <span class="math">e<sup>2x</sup>/2</span>。', '代入：<span class="math">(e²−1)/2</span>。'],
    tip: '指数上有系数 2，积分时要除以 2。' });

  /* 5.5 substitution */
  add({ id: '5.5-1', chapter: 'ch5', section: '5.5', topic: 'Substitution', skill: '定积分换元',
    prompt: '<span class="math">∫<sub>0</sub><sup>1</sup>2x(x²+1)³dx=</span>',
    options: ['<span class="math">15/4</span>', '<span class="math">15</span>', '<span class="math">4</span>', '<span class="math">1/4</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=x²+1</span>，<span class="math">du=2x dx</span>；限 <span class="math">1→2</span>。', '<span class="math">∫<sub>1</sub><sup>2</sup> u³du=[u⁴/4]<sub>1</sub><sup>2</sup>=(16−1)/4=15/4</span>。'],
    tip: '换元必须换限，换完直接算。' });

  add({ id: '5.5-2', chapter: 'ch5', section: '5.5', topic: 'Substitution', skill: '三角换元',
    prompt: '<span class="math">∫<sub>0</sub><sup>π/2</sup>sin x cos x dx=</span>',
    options: ['<span class="math">1/2</span>', '<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">π/4</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=sin x</span>，<span class="math">du=cos x dx</span>；限 <span class="math">0→1</span>。', '<span class="math">∫<sub>0</sub><sup>1</sup> u du=1/2</span>。'],
    tip: '也可用 <span class="math">sin2x/2</span> 积分，结果相同。' });

  add({ id: '5.5-3', chapter: 'ch5', section: '5.5', topic: 'Substitution', skill: '指数换元',
    prompt: '<span class="math">∫<sub>0</sub><sup>1</sup>xe<sup>x²</sup>dx=</span>',
    options: ['<span class="math">(e−1)/2</span>', '<span class="math">e−1</span>', '<span class="math">e/2</span>', '<span class="math">2(e−1)</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=x²</span>，<span class="math">du=2x dx</span>；限 <span class="math">0→1</span>。', '<span class="math">(1/2)∫<sub>0</sub><sup>1</sup> e<sup>u</sup> du=(e−1)/2</span>。'],
    tip: '凑出 <span class="math">2x dx</span> 后要在外面补 <span class="math">1/2</span>。' });

  add({ id: '5.5-4', chapter: 'ch5', section: '5.5', topic: 'Substitution', skill: '对数换元',
    prompt: '<span class="math">∫<sub>1</sub><sup>e</sup>(ln x)/x dx=</span>',
    options: ['<span class="math">1/2</span>', '<span class="math">1</span>', '<span class="math">e</span>', '<span class="math">1/e</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=ln x</span>，<span class="math">du=dx/x</span>；限 <span class="math">0→1</span>。', '<span class="math">∫<sub>0</sub><sup>1</sup> u du=1/2</span>。'],
    tip: '<span class="math">dx/x</span> 是 <span class="math">ln x</span> 的微分，看到它就想换元。' });

  add({ id: '5.5-5', chapter: 'ch5', section: '5.5', topic: 'Substitution', skill: '定积分换元',
    prompt: '<span class="math">∫<sub>0</sub><sup>π/2</sup>cos x/(1+sin x)dx=</span>',
    options: ['<span class="math">ln2</span>', '<span class="math">1</span>', '<span class="math">π/4</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=1+sin x</span>，<span class="math">du=cos x dx</span>；限 <span class="math">1→2</span>。', '<span class="math">∫<sub>1</sub><sup>2</sup> du/u=ln2</span>。'],
    tip: '分母是 <span class="math">1+sin x</span>，分子正好是它的导数。' });

  /* 5.6 absolute / piecewise */
  add({ id: '5.6-1', chapter: 'ch5', section: '5.6', topic: 'Integral', skill: '绝对值积分',
    prompt: '<span class="math">∫<sub>0</sub><sup>2</sup>|x−1|dx=</span>',
    options: ['<span class="math">1</span>', '<span class="math">2</span>', '<span class="math">0</span>', '<span class="math">1/2</span>'],
    answer: 0,
    steps: ['零点 <span class="math">x=1</span>，分段：<span class="math">∫<sub>0</sub><sup>1</sup>(1−x)+∫<sub>1</sub><sup>2</sup>(x−1)</span>。', '两段面积各 <span class="math">1/2</span>，合计 1。'],
    tip: '绝对值先找零点，再分段去绝对值。' });

  add({ id: '5.6-2', chapter: 'ch5', section: '5.6', topic: 'Integral', skill: '绝对值积分',
    prompt: '<span class="math">∫<sub>−1</sub><sup>1</sup>|x|dx=</span>',
    options: ['<span class="math">1</span>', '<span class="math">0</span>', '<span class="math">2</span>', '<span class="math">1/2</span>'],
    answer: 0,
    steps: ['<span class="math">|x|</span> 是偶函数，<span class="math">∫<sub>−1</sub><sup>1</sup>=2∫<sub>0</sub><sup>1</sup></span>。', '<span class="math">2·(1/2)=1</span>。'],
    tip: '绝对值是偶函数，可利用对称性。' });

  add({ id: '5.6-3', chapter: 'ch5', section: '5.6', topic: 'Integral', skill: '绝对值三角',
    prompt: '<span class="math">∫<sub>0</sub><sup>π</sup>|cos x|dx=</span>',
    options: ['<span class="math">2</span>', '<span class="math">0</span>', '<span class="math">1</span>', '<span class="math">π</span>'],
    answer: 0,
    steps: ['<span class="math">cos x</span> 在 <span class="math">[0,π/2]</span> 为正，<span class="math">[π/2,π]</span> 为负。', '两段面积各 1，合计 2。'],
    tip: '几何面积永远非负；定积分可正可负。' });

  add({ id: '5.6-4', chapter: 'ch5', section: '5.6', topic: 'Integral', skill: '分段积分',
    prompt: '<span class="math">∫<sub>0</sub><sup>2</sup>|x²−1|dx=</span>',
    options: ['<span class="math">2</span>', '<span class="math">4/3</span>', '<span class="math">2/3</span>', '<span class="math">8/3</span>'],
    answer: 0,
    steps: ['<span class="math">x²−1</span> 在 <span class="math">[0,1]</span> 为负，<span class="math">[1,2]</span> 为正。', '<span class="math">∫<sub>0</sub><sup>1</sup>(1−x²)=2/3</span>，<span class="math">∫<sub>1</sub><sup>2</sup>(x²−1)=4/3</span>。', '合计 2。'],
    tip: '零点在区间内部时要分段，不能直接对整个区间去绝对值。' });

  add({ id: '5.6-5', chapter: 'ch5', section: '5.6', topic: 'Integral', skill: '面积',
    prompt: '曲线 <span class="math">y=x²</span> 与 <span class="math">x</span> 轴在 <span class="math">[−1,1]</span> 上围成的面积是',
    options: ['<span class="math">2/3</span>', '<span class="math">1/3</span>', '<span class="math">1</span>', '<span class="math">4/3</span>'],
    answer: 0,
    steps: ['<span class="math">x²≥0</span>，面积 <span class="math">=∫<sub>−1</sub><sup>1</sup>x²dx</span>。', '<span class="math">=[x³/3]<sub>−1</sub><sup>1</sup>=2/3</span>。'],
    tip: '面积是定积分的绝对值之和；本题函数非负，直接积分即可。' });

  /* 5.7 average / symmetry */
  add({ id: '5.7-1', chapter: 'ch5', section: '5.7', topic: 'Average', skill: '平均值',
    prompt: '<span class="math">f(x)=x</span> 在 <span class="math">[0,2]</span> 上的平均值是',
    options: ['<span class="math">1</span>', '<span class="math">2</span>', '<span class="math">1/2</span>', '<span class="math">0</span>'],
    answer: 0,
    steps: ['<span class="math">1/(2−0)∫<sub>0</sub><sup>2</sup> x dx</span>。', '<span class="math">=(1/2)·2=1</span>。'],
    tip: '平均值 = 积分 ÷ 区间长度。' });

  add({ id: '5.7-2', chapter: 'ch5', section: '5.7', topic: 'Average', skill: '平均值',
    prompt: '<span class="math">f(x)=x²</span> 在 <span class="math">[0,3]</span> 上的平均值是',
    options: ['<span class="math">3</span>', '<span class="math">9</span>', '<span class="math">1</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['<span class="math">(1/3)∫<sub>0</sub><sup>3</sup>x²dx</span>。', '<span class="math">=(1/3)·9=3</span>。'],
    tip: '先算积分再除以长度，别把顺序弄反。' });

  add({ id: '5.7-3', chapter: 'ch5', section: '5.7', topic: 'Integral', skill: '奇函数',
    prompt: '<span class="math">∫<sub>−2</sub><sup>2</sup>x⁵dx=</span>',
    options: ['<span class="math">0</span>', '<span class="math">32/3</span>', '<span class="math">64/3</span>', '<span class="math">2</span>'],
    answer: 0,
    steps: ['<span class="math">x⁵</span> 是奇函数，区间对称。', '积分为 0。'],
    tip: '先判断奇偶性，能秒杀对称区间积分。' });

  add({ id: '5.7-4', chapter: 'ch5', section: '5.7', topic: 'Integral', skill: '偶函数',
    prompt: '<span class="math">∫<sub>−1</sub><sup>1</sup>(x²+1)dx=</span>',
    options: ['<span class="math">8/3</span>', '<span class="math">4/3</span>', '<span class="math">2</span>', '<span class="math">10/3</span>'],
    answer: 0,
    steps: ['被积函数为偶函数：<span class="math">2∫<sub>0</sub><sup>1</sup>(x²+1)dx</span>。', '<span class="math">=2(1/3+1)=8/3</span>。'],
    tip: '偶函数在对称区间上积分翻倍。' });

  add({ id: '5.7-5', chapter: 'ch5', section: '5.7', topic: 'Average', skill: '平均值',
    prompt: '<span class="math">f(x)=sin x</span> 在 <span class="math">[0,π]</span> 上的平均值是',
    options: ['<span class="math">2/π</span>', '<span class="math">π/2</span>', '<span class="math">1</span>', '<span class="math">0</span>'],
    answer: 0,
    steps: ['<span class="math">(1/π)∫<sub>0</sub>^π sin x dx</span>。', '<span class="math">=(1/π)·2=2/π</span>。'],
    tip: '平均值可以小于最大值 1，不要凭直觉写 1。' });

  window.QB_CH5 = B;
})();
