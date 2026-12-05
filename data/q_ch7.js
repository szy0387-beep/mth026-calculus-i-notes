/* Ch7 — Techniques of integration: 15 original MCQs. */
(function () {
  'use strict';
  const B = [];
  const add = (o) => B.push(o);

  /* 7.1 substitution */
  add({ id: '7.1-1', chapter: 'ch7', section: '7.1', topic: 'Integration', skill: '换元积分',
    prompt: '<span class="math">∫2x(x²+1)<sup>5</sup>dx=</span>',
    options: ['<span class="math">(x²+1)<sup>6</sup>/6+C</span>', '<span class="math">(x²+1)<sup>6</sup>+C</span>', '<span class="math">x²(x²+1)<sup>6</sup>/6+C</span>', '<span class="math">(x²+1)<sup>5</sup>/5+C</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=x²+1</span>，<span class="math">du=2x dx</span>。', '<span class="math">∫u<sup>5</sup>du=u<sup>6</sup>/6+C</span>。', '换回：<span class="math">(x²+1)<sup>6</sup>/6+C</span>。'],
    tip: '不定积分换元后要换回原变量，并加 <span class="math">+C</span>。' });

  add({ id: '7.1-2', chapter: 'ch7', section: '7.1', topic: 'Integration', skill: '线性换元',
    prompt: '<span class="math">∫cos(3x)dx=</span>',
    options: ['<span class="math">sin(3x)/3+C</span>', '<span class="math">sin(3x)+C</span>', '<span class="math">3sin(3x)+C</span>', '<span class="math">−sin(3x)/3+C</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=3x</span>，<span class="math">du=3dx</span>。', '<span class="math">(1/3)∫cos u du=sin(3x)/3+C</span>。'],
    tip: '线性内层 <span class="math">ax+b</span> 的积分要除以 <span class="math">a</span>。' });

  add({ id: '7.1-3', chapter: 'ch7', section: '7.1', topic: 'Integration', skill: '对数换元',
    prompt: '<span class="math">∫x/(x²+1)dx=</span>',
    options: ['<span class="math">(1/2)ln(x²+1)+C</span>', '<span class="math">ln(x²+1)+C</span>', '<span class="math">2ln(x²+1)+C</span>', '<span class="math">arctan x+C</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=x²+1</span>，<span class="math">du=2x dx</span>。', '<span class="math">(1/2)∫du/u=(1/2)ln(x²+1)+C</span>。'],
    tip: '分子是分母导数的一半，补 <span class="math">1/2</span>。' });

  add({ id: '7.1-4', chapter: 'ch7', section: '7.1', topic: 'Substitution', skill: '定积分换元',
    prompt: '<span class="math">∫<sub>0</sub><sup>1</sup>x²e<sup>x³</sup>dx=</span>',
    options: ['<span class="math">(e−1)/3</span>', '<span class="math">e−1</span>', '<span class="math">e/3</span>', '<span class="math">3(e−1)</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=x³</span>，<span class="math">du=3x²dx</span>；限 <span class="math">0→1</span>。', '<span class="math">(1/3)∫<sub>0</sub><sup>1</sup>e<sup>u</sup> du=(e−1)/3</span>。'],
    tip: '定积分换元后直接换限，不必换回 <span class="math">x</span>。' });

  /* 7.2 by parts */
  add({ id: '7.2-1', chapter: 'ch7', section: '7.2', topic: 'Integration', skill: '分部积分',
    prompt: '<span class="math">∫xe<sup>x</sup>dx=</span>',
    options: ['<span class="math">(x−1)e<sup>x</sup>+C</span>', '<span class="math">(x+1)e<sup>x</sup>+C</span>', '<span class="math">xe<sup>x</sup>+C</span>', '<span class="math">x²e<sup>x</sup>/2+C</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=x</span>，<span class="math">dv=e<sup>x</sup>dx</span>，则 <span class="math">v=e<sup>x</sup></span>。', '<span class="math">∫xe<sup>x</sup>dx=xe<sup>x</sup>−∫e<sup>x</sup>dx=(x−1)e<sup>x</sup>+C</span>。'],
    tip: '多项式乘指数：选多项式为 <span class="math">u</span>，求导后降次。' });

  add({ id: '7.2-2', chapter: 'ch7', section: '7.2', topic: 'Integration', skill: '分部积分',
    prompt: '<span class="math">∫x sin x dx=</span>',
    options: ['<span class="math">−x cos x+sin x+C</span>', '<span class="math">x cos x−sin x+C</span>', '<span class="math">−x cos x−sin x+C</span>', '<span class="math">x sin x+cos x+C</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=x</span>，<span class="math">dv=sinx dx</span>，<span class="math">v=−cosx</span>。', '<span class="math">∫x sinx dx=−x cosx+∫cosx dx</span>。', '<span class="math">=−x cosx+sinx+C</span>。'],
    tip: '分部时 <span class="math">v</span> 的负号要带进第二项，负负得正。' });

  add({ id: '7.2-3', chapter: 'ch7', section: '7.2', topic: 'Integration', skill: '分部积分',
    prompt: '<span class="math">∫ln x dx=</span>',
    options: ['<span class="math">x ln x−x+C</span>', '<span class="math">x ln x+x+C</span>', '<span class="math">ln x/x+C</span>', '<span class="math">x/ln x+C</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=ln x</span>，<span class="math">dv=dx</span>，<span class="math">v=x</span>。', '<span class="math">∫lnx dx=xlnx−∫1dx=xlnx−x+C</span>。'],
    tip: '只有 <span class="math">ln x</span> 时，把 <span class="math">dv</span> 看成 <span class="math">dx</span>。' });

  add({ id: '7.2-4', chapter: 'ch7', section: '7.2', topic: 'Integration', skill: '两次分部',
    prompt: '<span class="math">∫x²e<sup>x</sup>dx=</span>',
    options: ['<span class="math">e<sup>x</sup>(x²−2x+2)+C</span>', '<span class="math">e<sup>x</sup>(x²+2x+2)+C</span>', '<span class="math">e<sup>x</sup>(x²−2x)+C</span>', '<span class="math">x²e<sup>x</sup>+C</span>'],
    answer: 0,
    steps: ['第一次：<span class="math">x²e<sup>x</sup>−2∫xe<sup>x</sup>dx</span>。', '第二次：<span class="math">∫xe<sup>x</sup>=(x−1)e<sup>x</sup></span>。', '合并：<span class="math">e<sup>x</sup>(x²−2x+2)+C</span>。'],
    tip: '多项式次数为 2 时，分部两次；符号交替要小心。' });

  /* 7.3 trig integrals */
  add({ id: '7.3-1', chapter: 'ch7', section: '7.3', topic: 'Integration', skill: '三角降次',
    prompt: '<span class="math">∫sin²x dx=</span>',
    options: ['<span class="math">x/2−sin2x/4+C</span>', '<span class="math">x/2+sin2x/4+C</span>', '<span class="math">−cos²x/2+C</span>', '<span class="math">sin³x/3+C</span>'],
    answer: 0,
    steps: ['<span class="math">sin²x=(1−cos2x)/2</span>。', '积分：<span class="math">x/2−sin2x/4+C</span>。'],
    tip: '偶次幂用半角公式降次，不能直接套幂函数。' });

  add({ id: '7.3-2', chapter: 'ch7', section: '7.3', topic: 'Integration', skill: '奇次三角',
    prompt: '<span class="math">∫sin³x dx=</span>',
    options: ['<span class="math">−cos x+cos³x/3+C</span>', '<span class="math">cos x−cos³x/3+C</span>', '<span class="math">sin⁴x/4+C</span>', '<span class="math">−sin²x cos x+C</span>'],
    answer: 0,
    steps: ['拆一个正弦：<span class="math">∫(1−cos²x)sinx dx</span>。', '令 <span class="math">u=cosx</span>，得 <span class="math">−∫(1−u²)du</span>。', '<span class="math">=−u+u³/3+C</span>。'],
    tip: '奇次幂拆出一个因子做 <span class="math">du</span>；不要用降次公式。' });

  add({ id: '7.3-3', chapter: 'ch7', section: '7.3', topic: 'Integration', skill: '换元三角',
    prompt: '<span class="math">∫sin x cos²x dx=</span>',
    options: ['<span class="math">−cos³x/3+C</span>', '<span class="math">cos³x/3+C</span>', '<span class="math">sin²x/2+C</span>', '<span class="math">−sin³x/3+C</span>'],
    answer: 0,
    steps: ['令 <span class="math">u=cosx</span>，<span class="math">du=−sinx dx</span>。', '<span class="math">−∫u²du=−u³/3+C</span>。'],
    tip: '余弦的幂且外面有正弦，直接换元 <span class="math">u=cosx</span>。' });

  add({ id: '7.3-4', chapter: 'ch7', section: '7.3', topic: 'Integral', skill: '定积分降次',
    prompt: '<span class="math">∫<sub>0</sub><sup>π/2</sup>sin²x dx=</span>',
    options: ['<span class="math">π/4</span>', '<span class="math">π/2</span>', '<span class="math">1</span>', '<span class="math">1/2</span>'],
    answer: 0,
    steps: ['<span class="math">∫sin²x dx=x/2−sin2x/4</span>。', '代入：<span class="math">(π/4−0)−(0−0)=π/4</span>。'],
    tip: '对称性：<span class="math">∫<sub>0</sub><sup>π/2</sup>sin²=∫<sub>0</sub><sup>π/2</sup>cos²=π/4</span>。' });

  /* 7.4 strategy */
  add({ id: '7.4-1', chapter: 'ch7', section: '7.4', topic: 'Integration', skill: '策略选择',
    prompt: '求 <span class="math">∫x²cos x dx</span> 最合适的第一步是',
    options: ['分部积分，令 <span class="math">u=x²</span>', '换元 <span class="math">u=cosx</span>', '先展开 <span class="math">cosx</span>', '直接套幂函数公式'],
    answer: 0,
    steps: ['多项式乘三角，属于分部积分的标准型。', '令 <span class="math">u=x²</span> 可降次，第二次分部后得到简单积分。'],
    tip: '多项式 × 指数/三角 → 分部，多项式当 <span class="math">u</span>。' });

  add({ id: '7.4-2', chapter: 'ch7', section: '7.4', topic: 'Integration', skill: '策略选择',
    prompt: '求 <span class="math">∫x/(1+x²)dx</span> 最合适的方法是',
    options: ['换元 <span class="math">u=1+x²</span>', '分部积分', '三角换元', '部分分式'],
    answer: 0,
    steps: ['分母导数 <span class="math">2x</span> 与分子成比例。', '令 <span class="math">u=1+x²</span>，得 <span class="math">(1/2)ln(1+x²)+C</span>。'],
    tip: '先看“内层导数是否在分子”，这是换元的信号。' });

  add({ id: '7.4-3', chapter: 'ch7', section: '7.4', topic: 'Integration', skill: '结果检验',
    prompt: '要检验 <span class="math">∫f(x)dx=F(x)+C</span> 是否正确，应该',
    options: ['对 <span class="math">F(x)</span> 求导，看是否等于 <span class="math">f(x)</span>', '对 <span class="math">f(x)</span> 求导，看是否等于 <span class="math">F(x)</span>', '把 <span class="math">x=0</span> 代入', '对 <span class="math">F(x)</span> 再积分'],
    answer: 0,
    steps: ['不定积分是求导的逆运算。', '所以 <span class="math">F′(x)</span> 应等于被积函数 <span class="math">f(x)</span>。'],
    tip: '做完积分花 10 秒求导验算，能抓住大部分符号错误。' });

  window.QB_CH7 = B;
})();
