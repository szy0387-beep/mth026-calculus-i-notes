/* MTH026 mock final: 20 original MCQs + 3 original long questions.
   Written to mirror the real exam structure; answer key independently checked. */
(function () {
  'use strict';

  const MCQ = [
    {
      id: 'e1', prompt: 'Let <span class="math">f(u)=√(3−u)</span> and <span class="math">g(x)=ln x</span>. What is the domain of <span class="math">f∘g</span>?',
      options: ['<span class="math">(0,e³)</span>', '<span class="math">[0,e³]</span>', '<span class="math">(0,e³]</span>', '<span class="math">(0,∞)</span>'],
      answer: 2,
      steps: ['We need <span class="math">3−ln x≥0</span>, so <span class="math">ln x≤3</span> and <span class="math">x≤e³</span>.', 'Also <span class="math">ln x</span> requires <span class="math">x&gt;0</span>.', 'At <span class="math">x=e³</span> the square root is 0, which is allowed; <span class="math">x=0</span> is not. Domain: <span class="math">(0,e³]</span>.'],
      tip: '根号取 0 可以，对数真数必须严格大于 0。'
    },
    {
      id: 'e2', prompt: 'Evaluate <span class="math">arctan(tan(3π/4))</span>.',
      options: ['<span class="math">3π/4</span>', '<span class="math">π/4</span>', '<span class="math">−3π/4</span>', '<span class="math">−π/4</span>'],
      answer: 3,
      steps: ['<span class="math">tan(3π/4)=−1</span>.', 'arctan returns the angle in <span class="math">(−π/2,π/2)</span> with tangent <span class="math">−1</span>.', 'That angle is <span class="math">−π/4</span>, not <span class="math">3π/4</span>.'],
      tip: 'arctan 的值域是 (−π/2,π/2)，不能直接写回原角。'
    },
    {
      id: 'e3', prompt: 'Evaluate <span class="math">lim<sub>x→2</sub>(√(x+2)−2)/(x−2)</span>.',
      options: ['<span class="math">0</span>', '<span class="math">1/4</span>', '<span class="math">1/2</span>', 'The limit does not exist.'],
      answer: 1,
      steps: ['Multiply by the conjugate: <span class="math">(x+2−4)/[(x−2)(√(x+2)+2)]</span>.', 'Cancel <span class="math">x−2</span>: the expression becomes <span class="math">1/(√(x+2)+2)</span>.', 'At <span class="math">x=2</span>: <span class="math">1/(2+2)=1/4</span>.'],
      tip: '0/0 型先有理化，再约去公因子。'
    },
    {
      id: 'e4', prompt: 'Let <span class="math">f(x)=x² arctan x</span>. Find <span class="math">f′(1)</span>.',
      options: ['<span class="math">π/2+1/2</span>', '<span class="math">π/4+1/2</span>', '<span class="math">π/2</span>', '<span class="math">1/2</span>'],
      answer: 0,
      steps: ['Product rule: <span class="math">f′(x)=2x arctan x+x²/(1+x²)</span>.', 'At <span class="math">x=1</span>: <span class="math">2·(π/4)+1/2</span>.', 'Simplify: <span class="math">π/2+1/2</span>.'],
      tip: '第二项是 x² 乘 arctan 的导数 1/(1+x²)。'
    },
    {
      id: 'e5', prompt: 'The equation <span class="math">x³+y³=9</span> defines <span class="math">y</span> near <span class="math">(2,1)</span>. Find <span class="math">y′</span> at <span class="math">(2,1)</span>.',
      options: ['<span class="math">4</span>', '<span class="math">−2</span>', '<span class="math">−4</span>', '<span class="math">1/4</span>'],
      answer: 2,
      steps: ['Differentiate: <span class="math">3x²+3y² y′=0</span>.', 'So <span class="math">y′=−x²/y²</span>.', 'At <span class="math">(2,1)</span>: <span class="math">y′=−4/1=−4</span>.'],
      tip: '常数 9 求导为 0；解出 y′ 后再代点。'
    },
    {
      id: 'e6', prompt: 'A square expands so that its diagonal increases at <span class="math">2 cm/s</span>. How fast is its area increasing when the side is <span class="math">10 cm</span>?',
      options: ['<span class="math">10√2 cm²/s</span>', '<span class="math">20 cm²/s</span>', '<span class="math">20√2 cm²/s</span>', '<span class="math">40 cm²/s</span>'],
      answer: 2,
      steps: ['<span class="math">D=√2 s</span>, so <span class="math">dD/dt=√2 ds/dt</span> and <span class="math">ds/dt=2/√2=√2</span>.', '<span class="math">A=s²</span>, so <span class="math">dA/dt=2s ds/dt</span>.', 'At <span class="math">s=10</span>: <span class="math">dA/dt=20√2</span>.'],
      tip: '先用对角线关系求 ds/dt，再对面积求导。'
    },
    {
      id: 'e7', prompt: 'Let <span class="math">f(x)=x<sup>1/x</sup></span>, <span class="math">x&gt;0</span>. Which formula gives <span class="math">f′(x)</span>?',
      options: ['<span class="math">x<sup>1/x</sup>(ln x−1)/x²</span>', '<span class="math">x<sup>1/x</sup>(1−ln x)/x²</span>', '<span class="math">x<sup>1/x</sup>/x</span>', '<span class="math">x<sup>1/x</sup>(1+ln x)/x²</span>'],
      answer: 1,
      steps: ['Take logs: <span class="math">ln f=(ln x)/x</span>.', 'Differentiate: <span class="math">f′/f=(1−ln x)/x²</span>.', 'So <span class="math">f′=x<sup>1/x</sup>(1−ln x)/x²</span>.'],
      tip: '幂指函数先取对数；商的求导分子是 1−ln x。'
    },
    {
      id: 'e8', prompt: 'Evaluate <span class="math">lim<sub>x→∞</sub>(3x+sin x)/(x+2)</span>.',
      options: ['<span class="math">0</span>', '<span class="math">1</span>', '<span class="math">3</span>', 'The limit does not exist.'],
      answer: 2,
      steps: ['Divide numerator and denominator by <span class="math">x</span>: <span class="math">(3+sin x/x)/(1+2/x)</span>.', 'Since <span class="math">|sin x|≤1</span>, <span class="math">sin x/x→0</span>.', 'The limit is <span class="math">3/1=3</span>.'],
      tip: '有界振荡项除以 x 趋于 0，剩下的系数决定极限。'
    },
    {
      id: 'e9', prompt: 'Let <span class="math">f(x)=(2x²+1)/(x²−4)</span>. Which option lists all vertical and horizontal asymptotes?',
      options: ['Vertical <span class="math">x=±2</span>; horizontal <span class="math">y=2</span>', 'Vertical <span class="math">x=2</span>; horizontal <span class="math">y=2</span>', 'Vertical <span class="math">x=±2</span>; horizontal <span class="math">y=0</span>', 'Vertical <span class="math">x=±2</span>; no horizontal asymptote'],
      answer: 0,
      steps: ['Denominator zero at <span class="math">x=±2</span>, numerator there is <span class="math">9</span>, so both are vertical asymptotes.', 'As <span class="math">x→±∞</span>, the ratio tends to the leading coefficients <span class="math">2/1=2</span>.', 'Horizontal asymptote: <span class="math">y=2</span> on both sides.'],
      tip: '分母的两个零点都要检查；水平渐近线看最高次项系数比。'
    },
    {
      id: 'e10', prompt: 'Let <span class="math">f(x)=(x²−9)/(x−3)</span> for <span class="math">x≠3</span>. Which value of <span class="math">f(3)</span> makes <span class="math">f</span> continuous at <span class="math">x=3</span>?',
      options: ['<span class="math">0</span>', '<span class="math">3</span>', '<span class="math">6</span>', '<span class="math">9</span>'],
      answer: 2,
      steps: ['Factor: <span class="math">(x−3)(x+3)/(x−3)=x+3</span> for <span class="math">x≠3</span>.', '<span class="math">lim<sub>x→3</sub>f(x)=6</span>.', 'Set <span class="math">f(3)=6</span> to match the limit.'],
      tip: '可去间断点：补上极限值即可连续。'
    },
    {
      id: 'e11', prompt: 'The equation <span class="math">x³+x−1=0</span> has a root in which interval?',
      options: ['<span class="math">(−1,0)</span>', '<span class="math">(0,1)</span>', '<span class="math">(1,2)</span>', '<span class="math">(2,3)</span>'],
      answer: 1,
      steps: ['<span class="math">f(0)=−1&lt;0</span> and <span class="math">f(1)=1&gt;0</span>.', '<span class="math">f</span> is continuous on <span class="math">[0,1]</span>.', 'By the IVT, a root lies in <span class="math">(0,1)</span>.'],
      tip: '找端点异号的区间；先算整数点的函数值。'
    },
    {
      id: 'e12', prompt: 'Suppose <span class="math">F′(x)=2x+sec²x</span> and <span class="math">F(0)=1</span>. Which formula gives <span class="math">F(x)</span>?',
      options: ['<span class="math">x²+tan x−1</span>', '<span class="math">x²+sec²x+1</span>', '<span class="math">x²+tan x+1</span>', '<span class="math">2x+tan x+1</span>'],
      answer: 2,
      steps: ['Integrate: <span class="math">F=x²+tan x+C</span>.', '<span class="math">F(0)=0+0+C=1</span>, so <span class="math">C=1</span>.'],
      tip: 'sec²x 的原函数是 tan x，不要误写成 sec²x。'
    },
    {
      id: 'e13', prompt: 'Suppose <span class="math">∫<sub>0</sub><sup>4</sup>f=10</span> and <span class="math">∫<sub>2</sub><sup>4</sup>f=3</span>. Evaluate <span class="math">∫<sub>0</sub><sup>2</sup>[2f(x)+1]dx</span>.',
      options: ['<span class="math">16</span>', '<span class="math">14</span>', '<span class="math">17</span>', '<span class="math">15</span>'],
      answer: 0,
      steps: ['<span class="math">∫_0^2 f=10−3=7</span>.', '<span class="math">∫_0^2 2f=14</span> and <span class="math">∫_0^2 1 dx=2</span>.', 'Total: <span class="math">14+2=16</span>.'],
      tip: '常数项积分要乘区间长度 2，别漏。'
    },
    {
      id: 'e14', prompt: 'Evaluate <span class="math">∫<sub>0</sub><sup>1</sup>x e<sup>x²</sup>dx</span>.',
      options: ['<span class="math">e−1</span>', '<span class="math">(e−1)/2</span>', '<span class="math">(e+1)/2</span>', '<span class="math">1/2</span>'],
      answer: 1,
      steps: ['Let <span class="math">u=x²</span>, <span class="math">du=2x dx</span>.', 'Limits: <span class="math">0→0</span>, <span class="math">1→1</span>; integral becomes <span class="math">(1/2)∫_0^1 e<sup>u</sup>du</span>.', 'Value: <span class="math">(e−1)/2</span>.'],
      tip: '换元后外面会多出 1/2，容易丢。'
    },
    {
      id: 'e15', prompt: 'Evaluate <span class="math">∫<sub>0</sub><sup>1</sup>x e<sup>−x</sup>dx</span>.',
      options: ['<span class="math">2/e−1</span>', '<span class="math">1/e</span>', '<span class="math">1−1/e</span>', '<span class="math">1−2/e</span>'],
      answer: 3,
      steps: ['By parts: <span class="math">∫x e<sup>−x</sup>dx=−(x+1)e<sup>−x</sup></span>.', 'Evaluate <span class="math">0→1</span>: <span class="math">−2/e−(−1)</span>.', 'Result: <span class="math">1−2/e</span>.'],
      tip: '分部积分两次符号容易错，代端点前先整理原函数。'
    },
    {
      id: 'e16', prompt: 'Find the average value of <span class="math">f(x)=sin x</span> on <span class="math">[0,π]</span>.',
      options: ['<span class="math">1/2</span>', '<span class="math">2/π</span>', '<span class="math">1/π</span>', '<span class="math">π/2</span>'],
      answer: 1,
      steps: ['Average <span class="math">=1/(π−0)∫_0^π sin x dx</span>.', '<span class="math">∫_0^π sin x dx=2</span>.', 'Average <span class="math">=2/π</span>.'],
      tip: '平均值要除以区间长度 π，不是除以 2。'
    },
    {
      id: 'e17', prompt: 'A rectangle has perimeter <span class="math">40 cm</span>. What is its maximum area?',
      options: ['<span class="math">80 cm²</span>', '<span class="math">100 cm²</span>', '<span class="math">120 cm²</span>', '<span class="math">400 cm²</span>'],
      answer: 1,
      steps: ['<span class="math">2x+2y=40</span>, so <span class="math">y=20−x</span>.', '<span class="math">A=x(20−x)=20x−x²</span>.', '<span class="math">A′=20−2x=0</span> gives <span class="math">x=10</span>, <span class="math">y=10</span>, <span class="math">A=100</span>.'],
      tip: '周长固定时正方形面积最大。'
    },
    {
      id: 'e18', prompt: 'Let <span class="math">f(x)=|x−1|</span>. Which statement is correct at <span class="math">x=1</span>?',
      options: ['<span class="math">f′(1)=0</span>', '<span class="math">f′(1)=1</span>', '<span class="math">f′(1)=−1</span>', '<span class="math">f′(1)</span> does not exist because the one-sided derivatives differ'],
      answer: 3,
      steps: ['For <span class="math">x&gt;1</span>, <span class="math">f′=1</span>; for <span class="math">x&lt;1</span>, <span class="math">f′=−1</span>.', 'The left and right derivatives at <span class="math">1</span> are <span class="math">−1</span> and <span class="math">1</span>.', 'They differ, so <span class="math">f′(1)</span> does not exist (corner point).'],
      tip: '尖点处连续但不可导；左右导数必须相等。'
    },
    {
      id: 'e19', prompt: 'Evaluate <span class="math">∫<sub>0</sub><sup>2</sup>|x−1|dx</span>.',
      options: ['<span class="math">1/2</span>', '<span class="math">1</span>', '<span class="math">3/2</span>', '<span class="math">2</span>'],
      answer: 1,
      steps: ['Split at <span class="math">x=1</span>: <span class="math">∫_0^1(1−x)dx+∫_1^2(x−1)dx</span>.', 'Each triangle has area <span class="math">1/2</span>.', 'Total: <span class="math">1</span>.'],
      tip: '绝对值先找零点分段，再分别积分。'
    },
    {
      id: 'e20', prompt: 'Evaluate <span class="math">∫<sub>−2</sub><sup>2</sup>(x³cos x+x²)dx</span>.',
      options: ['<span class="math">0</span>', '<span class="math">8/3</span>', '<span class="math">16/3</span>', '<span class="math">32/3</span>'],
      answer: 2,
      steps: ['<span class="math">x³cos x</span> is odd, so its integral over <span class="math">[−2,2]</span> is 0.', '<span class="math">x²</span> is even: <span class="math">2∫_0^2 x²dx=2·8/3</span>.', 'Total: <span class="math">16/3</span>.'],
      tip: '对称区间先拆奇偶项；奇函数积分为 0。'
    }
  ];

  const LONG = [
    {
      id: 'q21', marks: 14, title: 'Question 21 · Limits, continuity and IVT',
      intro: 'For <span class="math">x≠0</span>, let <span class="math">g(x)=(1−cos x)/x²</span>.',
      parts: [
        { no: '(1)', marks: 3, prompt: 'Evaluate <span class="math">lim<sub>x→0</sub>g(x)</span>.', model: 'As <span class="math">x→0</span>, both <span class="math">1−cos x→0</span> and <span class="math">x²→0</span>, so apply L’Hôpital’s rule twice: <span class="math">lim (1−cos x)/x²=lim sin x/(2x)=lim cos x/2=1/2</span>.' },
        { no: '(2)', marks: 3, prompt: 'Define <span class="math">g(0)</span> so that the extended function is continuous at <span class="math">x=0</span>, and state its domain.', model: 'Set <span class="math">g(0)=1/2</span>. The limit equals the function value, so the extended function is continuous at <span class="math">0</span>; it is continuous elsewhere as a quotient of continuous functions with nonzero denominator. Its domain is <span class="math">ℝ</span>.' },
        { no: '(3)', marks: 3, prompt: 'Evaluate <span class="math">lim<sub>x→∞</sub>g(x)</span>.', model: 'Since <span class="math">0≤1−cos x≤2</span>, we have <span class="math">0≤g(x)≤2/x²</span>. As <span class="math">x→∞</span>, <span class="math">2/x²→0</span>, so by the Squeeze Theorem <span class="math">lim<sub>x→∞</sub>g(x)=0</span>.' },
        { no: '(4)', marks: 5, prompt: 'Using the continuous extension, apply the IVT to show that <span class="math">g(x)=1/3</span> has at least one solution in <span class="math">(π/2,π)</span>.', model: 'The extended <span class="math">g</span> is continuous on <span class="math">[π/2,π]</span>. We have <span class="math">g(π/2)=(1−0)/(π²/4)=4/π²</span> and <span class="math">g(π)=2/π²</span>. Since <span class="math">π²&lt;12</span>, <span class="math">4/π²&gt;1/3</span>; since <span class="math">π²&gt;6</span>, <span class="math">2/π²&lt;1/3</span>. Thus <span class="math">1/3</span> lies between <span class="math">g(π/2)</span> and <span class="math">g(π)</span>. By the Intermediate Value Theorem, there exists <span class="math">c∈(π/2,π)</span> with <span class="math">g(c)=1/3</span>.' }
      ],
      rubric: ['(1) 识别 0/0 型（1 分）、两次洛必达或等价无穷小（1 分）、得 1/2（1 分）', '(2) 补 g(0)=1/2（2 分）、定义域 ℝ（1 分）', '(3) 利用有界性放缩（2 分）、夹逼得 0（1 分）', '(4) 写连续（1 分）、算两个端点值（2 分）、说明 1/3 在两者之间（1 分）、IVT 结论（1 分）']
    },
    {
      id: 'q22', marks: 14, title: 'Question 22 · Derivatives and curve analysis',
      intro: 'Let <span class="math">f(x)=ln x/x</span>, <span class="math">x&gt;0</span>.',
      parts: [
        { no: '(1)', marks: 3, prompt: 'Find <span class="math">f′(x)</span>.', model: 'By the quotient rule, <span class="math">f′(x)=[(1/x)·x−ln x·1]/x²=(1−ln x)/x²</span>.' },
        { no: '(2)', marks: 3, prompt: 'Find the tangent line to the graph at <span class="math">x=1</span>.', model: '<span class="math">f(1)=0</span> and <span class="math">f′(1)=1</span>. The tangent is <span class="math">y−0=1(x−1)</span>, i.e. <span class="math">y=x−1</span>.' },
        { no: '(3)', marks: 5, prompt: 'Find <span class="math">f″(x)</span>, the intervals of concavity, and the inflection point.', model: '<span class="math">f″(x)=[(−1/x)x²−(1−ln x)·2x]/x⁴=(2ln x−3)/x³</span>. Since <span class="math">x³&gt;0</span>, the sign is that of <span class="math">2ln x−3</span>. Thus <span class="math">f″&lt;0</span> on <span class="math">(0,e<sup>3/2</sup>)</span> (concave down) and <span class="math">f″&gt;0</span> on <span class="math">(e<sup>3/2</sup>,∞)</span> (concave up). The inflection point is <span class="math">(e<sup>3/2</sup>, (3/2)e<sup>−3/2</sup>)</span>.' },
        { no: '(4)', marks: 3, prompt: 'Find where <span class="math">f</span> is increasing or decreasing, and its global maximum.', model: '<span class="math">f′=(1−ln x)/x²</span> is positive for <span class="math">x&lt;e</span> and negative for <span class="math">x&gt;e</span>. So <span class="math">f</span> increases on <span class="math">(0,e)</span> and decreases on <span class="math">(e,∞)</span>. The global maximum is <span class="math">f(e)=1/e</span>.' }
      ],
      rubric: ['(1) 商的法则正确（2 分）、化简为 (1−ln x)/x²（1 分）', '(2) 斜率 1（1 分）、切点 (1,0)（1 分）、方程 y=x−1（1 分）', '(3) f″ 正确（2 分）、零点 e^(3/2)（1 分）、凹凸区间（1 分）、拐点坐标（1 分）', '(4) 单调区间（2 分）、最大值 1/e（1 分）']
    },
    {
      id: 'q23', marks: 12, title: 'Question 23 · Accumulation function',
      intro: 'Let <span class="math">f(t)=t</span> for <span class="math">0≤t≤2</span>, <span class="math">f(t)=4−t</span> for <span class="math">2&lt;t≤4</span>, and <span class="math">f(t)=0</span> for <span class="math">4&lt;t≤6</span>. Define <span class="math">A(x)=∫<sub>0</sub><sup>x</sup>f(t)dt</span>.',
      parts: [
        { no: '(1)', marks: 4, prompt: 'Find <span class="math">A(2)</span> and <span class="math">A(4)</span>.', model: 'On <span class="math">[0,2]</span>, <span class="math">A(2)</span> is the area of the triangle with base 2 and height 2: <span class="math">(1/2)(2)(2)=2</span>. From <span class="math">2</span> to <span class="math">4</span>, the signed area is another triangle of area <span class="math">2</span>, so <span class="math">A(4)=2+2=4</span>.' },
        { no: '(2)', marks: 4, prompt: 'Find <span class="math">A′(3)</span> and the tangent line to <span class="math">y=A(x)</span> at <span class="math">x=3</span>.', model: 'By the FTC, <span class="math">A′(x)=f(x)</span>, so <span class="math">A′(3)=f(3)=4−3=1</span>. Also <span class="math">A(3)=2+∫_2^3(4−t)dt=2+[4t−t²/2]_2^3=2+7.5−6=3.5</span>. The tangent is <span class="math">y−3.5=1(x−3)</span>, i.e. <span class="math">y=x+0.5</span>.' },
        { no: '(3)', marks: 4, prompt: 'State where <span class="math">A</span> is increasing or decreasing on <span class="math">(0,6)</span>, and find its maximum value.', model: 'Since <span class="math">A′=f≥0</span> on <span class="math">(0,4)</span> and <span class="math">f&gt;0</span> there except at the endpoints, <span class="math">A</span> is increasing on <span class="math">(0,4)</span>; on <span class="math">(4,6)</span>, <span class="math">f=0</span>, so <span class="math">A</span> is constant. Hence the maximum is <span class="math">A(4)=4</span>, attained for all <span class="math">x∈[4,6]</span>.' }
      ],
      rubric: ['(1) A(2)=2（2 分）、A(4)=4（2 分）', '(2) A′(3)=f(3)=1（2 分）、A(3)=3.5（1 分）、切线 y=x+0.5（1 分）', '(3) 单调性判断（2 分）、最大值 4（1 分）、指出在 [4,6] 上取到（1 分）']
    }
  ];

  window.EXAM = {
    meta: { date: '2026-12-14', minutes: 120, total: 100, mcqMarks: 3, longMarks: 40 },
    mcq: MCQ,
    long: LONG
  };
})();
