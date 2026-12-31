// Line-by-line working for every step. Lines are TeX; a line starting with ~ is Thai text with inline $…$.
// The last line of each step is its result.
const t = String.raw

export const WORK: Record<string, Record<string, string[]>> = {
  's1': {
    sub: [t`\lim_{x\to 2}(x^2+1)`, t`=2^2+1`, t`=5`],
  },
  's2': {
    sides: [t`\lim_{x\to 1^-}f(x)=2`, t`\lim_{x\to 1^+}f(x)=3`, t`2\ne 3`, t`~ลิมิตสองข้างไม่มีอยู่`],
  },
  's3': {
    compare: [t`\lim_{x\to 1}f(x)=3`, t`f(1)=2`, t`3\ne 2`, t`~ไม่ต่อเนื่องที่ $x=1$`],
  },
  's4': {
    diff: [t`f(x)=x^3`, t`f'(x)=3x^{3-1}`, t`f'(x)=3x^2`],
  },
  's5': {
    sign: [t`f'(x)>0,\quad 1<x<3`, t`~ความชันเป็นบวก กราฟจึงขึ้น`, t`~$f$ เป็นฟังก์ชันเพิ่มบน $(1,\,3)$`],
  },
  's6': {
    anti: [t`(x^2)'=2x`, t`\int 2x\,dx=x^2+C`],
  },
  's7': {
    constant: [t`f(x)=7`, t`(c)'=0`, t`f'(x)=0`],
  },
  's8': {
    slope: [t`~เส้นสัมผัสกราฟที่ $x=2$`, t`m=f'(2)`, t`~$f'(2)$ คือความชันของเส้นสัมผัส`],
  },
  'm1': {
    factor: [t`\dfrac{x^2-4}{x-2}`, t`=\dfrac{(x-2)(x+2)}{x-2}`, t`=x+2,\quad x\ne 2`],
    sub: [t`\lim_{x\to 2}(x+2)`, t`=2+2`, t`=4`],
  },
  'm2': {
    conj: [t`\dfrac{\sqrt{x}-2}{x-4}\cdot\dfrac{\sqrt{x}+2}{\sqrt{x}+2}`, t`=\dfrac{x-4}{(x-4)(\sqrt{x}+2)}`, t`=\dfrac{1}{\sqrt{x}+2},\quad x\ne 4`],
    sub: [t`\lim_{x\to 4}\dfrac{1}{\sqrt{x}+2}`, t`=\dfrac{1}{2+2}`, t`=\dfrac{1}{4}`],
  },
  'm3': {
    limit: [t`\lim_{x\to 2}(x+1)`, t`=2+1`, t`=3`],
    equal: [t`f(2)=\lim_{x\to 2}f(x)`, t`k=3`],
  },
  'm4': {
    outer: [t`u=x^2+1,\quad y=u^3`, t`y'=3u^2\cdot u'`, t`y'=3(x^2+1)^2\cdot(x^2+1)'`],
    inner: [t`(x^2+1)'=2x`, t`y'=3(x^2+1)^2(2x)`, t`y'=6x(x^2+1)^2`],
  },
  'm5': {
    point: [t`f(2)=2^2=4`, t`~จุดสัมผัสคือ $(2,\,4)$`],
    diff: [t`f(x)=x^2`, t`f'(x)=2x`],
    slope: [t`m=f'(2)`, t`=2(2)`, t`=4`],
    line: [t`y-y_1=m(x-x_1)`, t`y-4=4(x-2)`, t`y=4x-4`],
  },
  'm6': {
    anti: [t`(x^2)'=2x`, t`F(x)=x^2`],
    bounds: [t`\int_0^2 2x\,dx=\Bigl[x^2\Bigr]_0^2`, t`=2^2-0^2`, t`=4`],
  },
  'm7': {
    product: [t`u=x^2+1,\quad v=x+2`, t`y'=u'v+uv'`, t`=2x(x+2)+(x^2+1)(1)`, t`=2x^2+4x+x^2+1`, t`=3x^2+4x+1`],
  },
  'm8': {
    quotient: [t`u=x+1,\quad v=x-1`, t`y'=\dfrac{u'v-uv'}{v^2}`, t`=\dfrac{(x-1)-(x+1)}{(x-1)^2}`, t`=\dfrac{-2}{(x-1)^2}`],
  },
  'c1': {
    left: [t`\lim_{x\to 1^-}(x+1)`, t`=1+1`, t`=2`],
    right: [t`\lim_{x\to 1^+}(3-x)`, t`=3-1`, t`=2`],
    value: [t`f(1)=3-1`, t`=2`],
    check: [t`\lim_{x\to 1^-}f(x)=\lim_{x\to 1^+}f(x)=f(1)`, t`2=2=2`, t`~ต่อเนื่องที่ $x=1$`],
  },
  'c2': {
    chain: [t`h'(x)=f'(2x+1)\cdot(2x+1)'`, t`f'(2x+1)=(2x+1)^2-9`, t`h'(x)=2\bigl[(2x+1)^2-9\bigr]`],
    critical: [t`(2x+1)^2-9=0`, t`2x+1=3\ ,\ {-3}`, t`x=1\ ,\ {-2}`],
    sign: [t`h'(-3)=32>0`, t`h'(0)=-16<0`, t`h'(2)=32>0`, t`~ที่ $x=1$ กราฟลงแล้วขึ้น จึงเป็นจุดต่ำสุดสัมพัทธ์`],
  },
  'c3': {
    critical: [t`f'(x)=3x^2-3`, t`3(x-1)(x+1)=0`, t`x=-1,\ 1`],
    ends: [t`f(-2)=-8+6=-2`, t`f(2)=8-6=2`],
    compare: [t`f(-1)=-1+3=2`, t`f(1)=1-3=-2`, t`\max=2,\quad \min=-2`],
  },
  'c4': {
    order: [t`x-x^2=x(1-x)`, t`0\le x\le 1\;\Rightarrow\; x(1-x)\ge 0`, t`~$y=x$ อยู่บน $y=x^2$`],
    area: [t`\int_0^1(x-x^2)\,dx`, t`=\left[\dfrac{x^2}{2}-\dfrac{x^3}{3}\right]_0^1`, t`=\dfrac12-\dfrac13`, t`=\dfrac16`],
  },
  'c5': {
    split: [t`-1\le x\le 0\;\Rightarrow\; y\le 0`, t`0\le x\le 1\;\Rightarrow\; y\ge 0`, t`~แบ่งช่วงที่ $x=0$`],
    area: [t`-\int_{-1}^0 x\,dx+\int_0^1 x\,dx`, t`=\dfrac12+\dfrac12`, t`=1`],
  },
  'c6': {
    integral: [t`\int_1^3(2t+1)\,dt`, t`=\Bigl[t^2+t\Bigr]_1^3`, t`=(9+3)-(1+1)`, t`=10`, t`~$10$ พันบาท $=10{,}000$ บาท`],
  },
  'c7': {
    model: [t`2x+2y=20`, t`y=10-x`, t`A(x)=x(10-x)`, t`A(x)=10x-x^2`],
    critical: [t`A'(x)=10-2x=0`, t`x=5`, t`A''(x)=-2<0`, t`~พื้นที่มากที่สุดที่ $x=5$`],
    answer: [t`y=10-5=5`, t`A(5)=5\times 5`, t`=25`],
  },
  'c8': {
    chain: [t`g(x)=\bigl(f(x)\bigr)^2`, t`g'(x)=2f(x)\cdot f'(x)`],
    sub: [t`g'(2)=2f(2)\cdot f'(2)`, t`=2(3)(4)`, t`=24`],
  },
  'calc2-s1': {
    rate: [t`V(t)=t^2+3t`, t`V'(t)=2t+3`, t`V'(4)=2(4)+3`, t`V'(4)=11`],
  },
  'calc2-s2': {
    right: [t`~$x\to 2^+$ ใช้สูตรฝั่ง $x>2$`, t`\lim_{x\to 2^+}(8-x)`, t`=8-2`, t`=6`],
  },
  'calc2-s3': {
    factor: [t`\dfrac{x^2+5x+6}{x+3}`, t`=\dfrac{(x+3)(x+2)}{x+3}`, t`=x+2`, t`\lim_{x\to -3}(x+2)=-3+2`, t`=-1`],
  },
  'calc2-s4': {
    parallel: [t`y'=2x-4`, t`2x-4=2`, t`2x=6`, t`x=3`],
  },
  'calc2-s5': {
    change: [t`-1<x<4:\quad f'(x)<0`, t`x>4:\quad f'(x)>0`, t`~กราฟลงแล้วขึ้นที่ $x=4$`],
  },
  'calc2-s6': {
    total: [t`20+\int_0^3(6t+4)\,dt`, t`=20+\Bigl[3t^2+4t\Bigr]_0^3`, t`=20+(27+12)`, t`=59`],
  },
  'calc2-m1': {
    factor: [t`\dfrac{x^2+x-12}{x-3}`, t`=\dfrac{(x-3)(x+4)}{x-3}`, t`=x+4,\quad x<3`],
    left: [t`\lim_{x\to 3^-}(x+4)`, t`=3+4`, t`=7`],
    right: [t`f(3)=k(3)+1`, t`\lim_{x\to 3^+}f(x)=f(3)=3k+1`],
    equal: [t`3k+1=7`, t`3k=6`, t`k=2`],
    answer: [t`f(x)=2x+1,\quad x\ge 3`, t`f(5)=2(5)+1`, t`=11`],
  },
  'calc2-m2': {
    shape: [t`\dfrac{f(2+3h)-f(2)}{h}`, t`=3\cdot\dfrac{f(2+3h)-f(2)}{3h}`, t`\lim_{h\to 0}\ \Rightarrow\ 3f'(2)`],
    diff: [t`f(x)=x^3-5x`, t`f'(x)=3x^2-5`],
    value: [t`f'(2)=3(2)^2-5`, t`=12-5`, t`=7`],
    answer: [t`3f'(2)=3(7)`, t`=21`],
  },
  'calc2-m3': {
    product: [t`u=x^2,\quad v=f(g(x))`, t`h'(x)=u'v+uv'`, t`=2x\,f(g(x))+x^2\bigl[f(g(x))\bigr]'`],
    chain: [t`\bigl[f(g(x))\bigr]'`, t`=f'(g(x))\cdot g'(x)`],
    value: [t`g(1)=2`, t`f(g(1))=f(2)`, t`=5`],
    slope: [t`f'(g(1))\cdot g'(1)`, t`=f'(2)\cdot g'(1)`, t`=4\cdot 3`, t`=12`],
    answer: [t`h'(1)=2(1)(5)+(1)^2(12)`, t`=10+12`, t`=22`],
  },
  'calc2-m4': {
    point: [t`y=3(2)-2=4`, t`~จุดสัมผัส $(2,\,4)$`, t`f(2)=4`],
    a: [t`f'(x)=2x+a`, t`f'(2)=4+a`, t`4+a=3`, t`a=-1`],
    b: [t`f(2)=2^2+(-1)(2)+b`, t`2+b=4`, t`b=2`],
    answer: [t`f(x)=x^2-x+2`, t`f(4)=16-4+2`, t`=14`],
  },
  'calc2-m5': {
    anti: [t`f(x)=\int(6x^2-6x)\,dx`, t`=2x^3-3x^2+C`],
    constant: [t`f(1)=2-3+C=3`, t`C-1=3`, t`C=4`, t`f(x)=2x^3-3x^2+4`],
    answer: [t`\int_0^2(2x^3-3x^2+4)\,dx`, t`=\left[\dfrac{x^4}{2}-x^3+4x\right]_0^2`, t`=8-8+8`, t`=8`],
  },
  'calc2-m6': {
    roots: [t`x^2-kx=0`, t`x(x-k)=0`, t`x=0,\ k`],
    sign: [t`0<x<k`, t`y=x(x-k)<0`, t`~กราฟอยู่ใต้แกน $X$`, t`-y=kx-x^2`],
    area: [t`\int_0^k(kx-x^2)\,dx`, t`=\left[\dfrac{kx^2}{2}-\dfrac{x^3}{3}\right]_0^k`, t`=\dfrac{k^3}{2}-\dfrac{k^3}{3}`, t`=\dfrac{k^3}{6}`],
    answer: [t`\dfrac{k^3}{6}=\dfrac{32}{3}`, t`k^3=64`, t`k=4`],
  },
  'calc2-c1': {
    critical: [t`3x^2-12x+9=0`, t`3(x-1)(x-3)=0`, t`x=1,\ 3`],
    classify: [t`f'(0)=9>0`, t`f'(2)=-3<0`, t`f'(4)=9>0`, t`~$x=1$ สูงสุดสัมพัทธ์`, t`~$x=3$ ต่ำสุดสัมพัทธ์`],
    anti: [t`f(x)=\int(3x^2-12x+9)\,dx`, t`=x^3-6x^2+9x+C`],
    constant: [t`f(3)=27-54+27+C`, t`C=2`],
    answer: [t`f(1)=1-6+9+2`, t`=6`],
  },
  'calc2-c2': {
    critical: [t`P'(x)=3x^2-24x+36`, t`3(x-2)(x-6)=0`, t`x=2,\ 6`],
    critvalue: [t`P(2)=8-48+72=32`, t`P(6)=216-432+216=0`],
    ends: [t`P(1)=1-12+36=25`, t`P(9)=729-972+324=81`],
    answer: [t`81>32>25>0`, t`~มากที่สุดคือ $81$ ร้อยบาท`, t`81\times 100=8{,}100`],
  },
  'calc2-c3': {
    fence: [t`~ตั้งฉาก $3$ แนว ขนาน $1$ แนว`, t`3x+y=60`, t`y=60-3x`],
    area: [t`A=x\cdot y`, t`A(x)=x(60-3x)`, t`=60x-3x^2`],
    domain: [t`60-3x\le 24\;\Rightarrow\; x\ge 12`, t`60-3x>0\;\Rightarrow\; x<20`, t`12\le x<20`],
    critical: [t`A'(x)=60-6x`, t`60-6x=0`, t`x=10`],
    decide: [t`10<12`, t`~จุดวิกฤตอยู่นอกช่วงที่ใช้ได้`, t`x\ge 12\;\Rightarrow\; A'(x)<0`, t`~พื้นที่มากที่สุดที่ $x=12$`],
    answer: [t`y=60-3(12)=24`, t`A=12\times 24`, t`=288`],
  },
  'calc2-c4': {
    meet: [t`x^2-4=2x-1`, t`x^2-2x-3=0`, t`(x+1)(x-3)=0`, t`x=-1,\ 3`],
    top: [t`x=0:\quad 0^2-4=-4`, t`x=0:\quad 2(0)-1=-1`, t`-1>-4`, t`~เส้นตรงอยู่บน`],
    height: [t`(2x-1)-(x^2-4)`, t`=-x^2+2x+3`],
    answer: [t`\int_{-1}^3(-x^2+2x+3)\,dx`, t`=\left[-\dfrac{x^3}{3}+x^2+3x\right]_{-1}^3`, t`=9-\left(-\dfrac53\right)`, t`=\dfrac{32}{3}`],
  },
  'calc2-c5': {
    cont: [t`a(2)^2+b(2)=2^3-5(2)+4`, t`4a+2b=8-10+4`, t`4a+2b=2`],
    diff: [t`(ax^2+bx)'=2ax+b`, t`(x^3-5x+4)'=3x^2-5`],
    slope: [t`2a(2)+b=3(2)^2-5`, t`4a+b=7`],
    solve: [t`(4a+2b)-(4a+b)=2-7`, t`b=-5`, t`4a-5=7`, t`a=3`],
    answer: [t`f(x)=3x^2-5x,\quad x\le 2`, t`f(-1)=3+5`, t`=8`],
  },
  'calc2-c6': {
    split: [t`\int_0^2 f(2x)\,dx+\int_0^2 3\,dx`, t`\int_0^2 3\,dx=3\times 2`, t`=6`],
    sub: [t`u=2x,\quad dx=\dfrac{du}{2}`, t`x=0\;\Rightarrow\; u=0`, t`x=2\;\Rightarrow\; u=4`, t`\int_0^2 f(2x)\,dx=\dfrac12\int_0^4 f(u)\,du`],
    range: [t`\int_0^4 f(x)\,dx`, t`=\int_0^6 f(x)\,dx-\int_4^6 f(x)\,dx`, t`=14-4`, t`=10`],
    answer: [t`\dfrac12(10)+6`, t`=5+6`, t`=11`],
  },
  'calc3-c1': {
    value: [t`\lim_{x\to 3}\bigl(f(x)-5\bigr)=0`, t`f(3)-5=0`, t`f(3)=5`],
    slope: [t`f'(3)=\lim_{x\to 3}\dfrac{f(x)-f(3)}{x-3}`, t`=\lim_{x\to 3}\dfrac{f(x)-5}{x-3}`, t`=4`],
    product: [t`g(x)=x^2\cdot f(x)`, t`g'(x)=2x\,f(x)+x^2f'(x)`],
    answer: [t`g'(3)=2(3)(5)+(3)^2(4)`, t`=30+36`, t`=66`],
  },
  'calc3-c2': {
    zero: [t`2^2+a(2)+b=0`, t`4+2a+b=0`, t`b=-2a-4`],
    factor: [t`x^2+ax-2a-4`, t`=(x-2)(x+a+2)`, t`\dfrac{(x-2)(x+a+2)}{x-2}=x+a+2`],
    a: [t`2+a+2=7`, t`a+4=7`, t`a=3`],
    answer: [t`b=-2(3)-4=-10`, t`a-b=3-(-10)`, t`=13`],
  },
  'calc3-c3': {
    point: [t`f(1)=-3`, t`1+a+b+2=-3`, t`a+b=-6`],
    slope: [t`f'(x)=3x^2+2ax+b`, t`3+2a+b=0`, t`2a+b=-3`],
    solve: [t`(2a+b)-(a+b)=-3-(-6)`, t`a=3`, t`b=-6-3=-9`],
    critical: [t`f'(x)=3x^2+6x-9`, t`3(x+3)(x-1)=0`, t`f'(-4)=15>0`, t`f'(0)=-9<0`, t`~จุดสูงสุดสัมพัทธ์อยู่ที่ $x=-3$`],
    answer: [t`f(x)=x^3+3x^2-9x+2`, t`f(-3)=-27+27+27+2`, t`=29`],
  },
  'calc3-c4': {
    read: [t`f(2)=3(2)+1=7`, t`f'(2)=3`],
    derive: [t`\bigl[f(x^2-2)\bigr]'=f'(x^2-2)\cdot 2x`, t`h'(x)=f(x^2-2)`, t`\quad+\,x\cdot f'(x^2-2)\cdot 2x`],
    inner: [t`x^2-2`, t`=2^2-2`, t`=2`],
    answer: [t`h'(2)=f(2)+2\cdot f'(2)\cdot 4`, t`=7+2(3)(4)`, t`=31`],
  },
  'calc3-c5': {
    left: [t`\int(4x+1)\,dx=2x^2+x+C`, t`f(0)=C=1`, t`f(x)=2x^2+x+1`],
    joint: [t`f(2)=2(2)^2+2+1`, t`=8+3`, t`=11`],
    right: [t`\int(3x^2-10)\,dx`, t`=x^3-10x+D`],
    constant: [t`2^3-10(2)+D=11`, t`D-12=11`, t`D=23`],
    answer: [t`f(3)=3^3-10(3)+23`, t`=27-30+23`, t`=20`],
  },
  'calc3-c6': {
    when: [t`12t-3t^2=0`, t`3t(4-t)=0`, t`t=0,\ 4`],
    sign: [t`0<t<4\;\Rightarrow\; r(t)>0`, t`4<t\le 6\;\Rightarrow\; r(t)<0`, t`~ปริมาตรมากที่สุดที่ $t=4$`],
    volume: [t`\int(12t-3t^2)\,dt=6t^2-t^3+C`, t`V(0)=C=40`, t`V(t)=40+6t^2-t^3`],
    answer: [t`V(4)=40+6(4)^2-4^3`, t`=40+96-64`, t`=72`],
  },
  'calc3-c7': {
    form: [t`f(-1)=0,\quad f(5)=0`, t`f(x)=a(x+1)(x-5)`],
    vertex: [t`x=\dfrac{-1+5}{2}`, t`x=2`],
    a: [t`f(2)=a(3)(-3)=9`, t`-9a=9`, t`a=-1`, t`f(x)=-x^2+4x+5`],
    segment: [t`~ฐาน $=5-(-1)=6$`, t`~สูง $=9$`, t`\dfrac23\times 6\times 9`, t`=36`],
    answer: [t`\int_{-1}^5(-x^2+4x+5)\,dx`, t`=\left[-\dfrac{x^3}{3}+2x^2+5x\right]_{-1}^5`, t`=\dfrac{100}{3}-\left(-\dfrac83\right)`, t`=36`],
  },
  'exam-01': {
    cont: [t`~$f$ ต่อเนื่องที่ $x=2$`, t`f(2)=\lim_{x\to 2}f(x)`],
    iso: [t`f(x)=\dfrac{\sqrt{x+7}-3}{x-2}`, t`~เมื่อ $x\ne 2$`],
    conj: [t`\dfrac{(x+7)-9}{(x-2)(\sqrt{x+7}+3)}`, t`=\dfrac{1}{\sqrt{x+7}+3}`],
    answer: [t`f(2)=\dfrac{1}{\sqrt{9}+3}`, t`=\dfrac16`],
  },
  'exam-08': {
    rule: [t`h'(x)=2f(x^2)\cdot\left[f(x^2)\right]'`, t`\left[f(x^2)\right]'=f'(x^2)\cdot 2x`, t`h'(x)=4x\,f(x^2)\,f'(x^2)`],
    slope: [t`x=1\;\Rightarrow\; x^2=1`, t`f'(1)=\sqrt{3(1)+1}`, t`=2`],
    answer: [t`h'(1)=4(1)f(1)f'(1)`, t`=4(5)(2)`, t`=40`],
  },
  'exam-15': {
    velocity: [t`v(t)=3t^2-18t+24`, t`=3(t-2)(t-4)`, t`t=2,\ 4`],
    sign: [t`0<t<2\;\Rightarrow\; v>0`, t`2<t<4\;\Rightarrow\; v<0`, t`~กลับทิศที่ $t=2$`],
    position: [t`s(0)=0`, t`s(2)=8-36+48=20`, t`s(4)=64-144+96=16`],
    answer: [t`|20-0|+|16-20|`, t`=20+4`, t`=24`],
  },
  'exam-22': {
    sides: [t`~กว้าง $=2x$`, t`~สูง $=12-x^2$`],
    area: [t`A(x)=2x(12-x^2)`, t`=24x-2x^3`],
    critical: [t`A'(x)=24-6x^2`, t`x^2=4`, t`x=2`],
    answer: [t`A(2)=24(2)-2(2)^3`, t`=48-16`, t`=32`],
  },
  'exam-29': {
    split: [t`0\le x\le 2:\ |x-2|=2-x`, t`2\le x\le 3:\ |x-2|=x-2`],
    left: [t`\int_0^2(2x-x^2)\,dx`, t`=\left[x^2-\dfrac{x^3}{3}\right]_0^2`, t`=\dfrac43`],
    right: [t`\int_2^3(x^2-2x)\,dx`, t`=\left[\dfrac{x^3}{3}-x^2\right]_2^3`, t`=0-\left(-\dfrac43\right)=\dfrac43`],
    answer: [t`\dfrac43+\dfrac43`, t`=\dfrac83`],
  },
  'exam-36': {
    meet: [t`~ให้ $k=c^2$ เมื่อ $c>0$`, t`x^2=c^2`, t`x=-c,\ c`],
    area: [t`\int_{-c}^{c}(c^2-x^2)\,dx`, t`=2\left(c^3-\dfrac{c^3}{3}\right)`, t`=\dfrac43c^3`],
    c: [t`\dfrac43c^3=36`, t`c^3=27`, t`c=3`],
    answer: [t`k=3^2`, t`=9`],
  },
  'exam-07': {
    low: [t`|x-3|=3-x`, t`f(x)=x(3-x)`, t`=3x-x^2`],
    high: [t`|x-3|=x-3`, t`f(x)=x(x-3)`, t`=x^2-3x`],
    d1: [t`f'(x)=3-2x`, t`f'(1)=1`],
    d5: [t`f'(x)=2x-3`, t`f'(5)=7`],
    answer: [t`f'(1)+f'(5)`, t`=1+7`, t`=8`],
  },
  'exam-14': {
    first: [t`f'(x)=3ax^2+2bx`, t`3a+2b=12`],
    second: [t`f''(x)=6ax+2b`, t`12a+2b=30`],
    solve: [t`9a=18`, t`a=2`, t`2b=12-6,\quad b=3`],
    answer: [t`f(-2)=2(-2)^3+3(-2)^2`, t`=-16+12`, t`=-4`],
  },
  'exam-21': {
    height: [t`x^2h=16`, t`h=\dfrac{16}{x^2}`],
    cost: [t`C=400x^2+100(4xh)`, t`=400x^2+400x\cdot\dfrac{16}{x^2}`, t`=400x^2+\dfrac{6400}{x}`],
    critical: [t`C'(x)=800x-\dfrac{6400}{x^2}`, t`800x^3=6400`, t`x^3=8,\quad x=2`],
    answer: [t`C(2)=400(2)^2+\dfrac{6400}{2}`, t`=1600+3200`, t`=4800`],
  },
  'exam-28': {
    root: [t`(x-3)(x+1)=0`, t`x=3,\ -1`, t`~ในช่วงนี้มีแค่ $x=3$`],
    below: [t`\left[\dfrac{x^3}{3}-x^2-3x\right]_0^3`, t`=9-9-9=-9`, t`~พื้นที่ $=9$`],
    above: [t`\left[\dfrac{x^3}{3}-x^2-3x\right]_3^4`, t`=-\dfrac{20}{3}-(-9)`, t`=\dfrac73`],
    answer: [t`9+\dfrac73`, t`=\dfrac{34}{3}`],
  },
  'exam-35': {
    k: [t`2(2)+k=3(2)^2-5`, t`4+k=7`, t`k=3`],
    left: [t`\left[x^2+3x\right]_0^2`, t`=4+6`, t`=10`],
    right: [t`\left[x^3-5x\right]_2^3`, t`=12-(-2)`, t`=14`],
    answer: [t`\int_0^3 f=\int_0^2 f+\int_2^3 f`, t`10+14=24`],
  },
  'exam-06': {
    combine: [t`x^2-4=(x-2)(x+2)`, t`\dfrac{(x+2)-k}{(x-2)(x+2)}`],
    k: [t`2+2-k=0`, t`k=4`],
    cancel: [t`\dfrac{x-2}{(x-2)(x+2)}`, t`=\dfrac{1}{x+2}`],
    answer: [t`\lim_{x\to 2}\dfrac{1}{x+2}`, t`=\dfrac14`],
  },
  'exam-13': {
    known: [t`y(2)=8-4+1=5`, t`y'=3x^2-2`, t`y'(2)=10`],
    slope: [t`y'=2x+a`, t`4+a=10`, t`a=6`],
    point: [t`4+2(6)+b=5`, t`b=-11`],
    answer: [t`a-b=6-(-11)`, t`=17`],
  },
  'exam-20': {
    model: [t`~ราคา $=100+5x$`, t`~ผู้ซื้อ $=200-5x$`],
    revenue: [t`R(x)=(100+5x)(200-5x)`, t`=20000+500x-25x^2`],
    critical: [t`R'(x)=500-50x`, t`500-50x=0`, t`x=10`],
    answer: [t`100+5(10)`, t`=150`],
  },
  'exam-27': {
    name: [t`K=\int_0^2 f(t)\,dt`, t`f(x)=3x^2+2x-K`],
    integrate: [t`\int_0^2(3x^2+2x-K)\,dx`, t`=\left[x^3+x^2-Kx\right]_0^2`, t`=12-2K`],
    k: [t`K=12-2K`, t`3K=12`, t`K=4`],
    answer: [t`f(3)=3(9)+2(3)-4`, t`=29`],
  },
  'exam-34': {
    v: [t`v(t)=\int(6t-4)\,dt`, t`=3t^2-4t+C`],
    c: [t`3-4+C=5`, t`C=6`, t`v(t)=3t^2-4t+6`],
    answer: [t`\left[t^3-2t^2+6t\right]_1^3`, t`=27-5`, t`=22`],
  },
  'exam-05': {
    up: [t`x\ne 0\;\Rightarrow\; x^2>0`, t`1+x^2>1`, t`1+x^2\to 1^+`],
    down: [t`x\ne 0\;\Rightarrow\; -x^2<0`, t`1-x^2<1`, t`1-x^2\to 1^-`],
    first: [t`\lim_{u\to 1^+}(7-u)`, t`=6`],
    second: [t`\lim_{u\to 1^-}(u^2+1)`, t`=2`],
    answer: [t`~ก้อนแรก $6$ ก้อนที่สอง $2$`, t`6+2=8`],
  },
  'exam-12': {
    point: [t`y=\sqrt{2(2)+5}`, t`=\sqrt9=3`, t`~จุดสัมผัสคือ $(2,3)$`],
    slope: [t`y'=\dfrac{2}{2\sqrt{2x+5}}`, t`=\dfrac{1}{\sqrt{2x+5}}`, t`y'(2)=\dfrac13`],
    line: [t`m_L=-3`, t`y-3=-3(x-2)`, t`y=-3x+9`],
    answer: [t`y=0\;\Rightarrow\; x=3`, t`x=0\;\Rightarrow\; y=9`, t`\dfrac12(3)(9)=\dfrac{27}{2}`],
  },
  'exam-19': {
    critical: [t`f'(x)=3x^2-12x+9`, t`=3(x-1)(x-3)`, t`~ใช้ $x=1$ เพราะ $3$ อยู่นอกช่วง`],
    values: [t`f(-1)=-1-6-9+k`, t`=-16+k`, t`f(1)=1-6+9+k`, t`=4+k`, t`f(2)=8-24+18+k`, t`=2+k`],
    k: [t`4+k=10`, t`k=6`],
    answer: [t`f(-1)=-16+6`, t`=-10`],
  },
  'exam-26': {
    a: [t`f'(x)=6x+a`, t`6+a=8`, t`a=2`],
    integral: [t`\left[x^3+\dfrac{a}{2}x^2+bx\right]_0^2`, t`=8+2a+2b`],
    b: [t`8+2(2)+2b=10`, t`2b=-2`, t`b=-1`],
    answer: [t`f(2)=3(4)+2(2)-1`, t`=15`],
  },
  'exam-33': {
    total: [t`\int_0^4 3x^2\,dx`, t`=\left[x^3\right]_0^4`, t`=64`],
    share: [t`1+7=8`, t`\dfrac{64}{8}=8`],
    left: [t`\int_0^k 3x^2\,dx`, t`=k^3`],
    answer: [t`k^3=8`, t`k=2`],
  },
  'exam-04': {
    right: [t`\lim_{x\to 2^+}(x^2+kx+6)`, t`=4+2k+6`, t`=10+2k`],
    left: [t`\lim_{x\to 2^-}-(x^2+kx+6)`, t`=-(10+2k)`],
    k: [t`-(10+2k)=10+2k`, t`10+2k=0`, t`k=-5`],
    answer: [t`f(4)=\dfrac{|4-2|(16-20+6)}{4-2}`, t`=\dfrac{2\cdot 2}{2}`, t`=2`],
  },
  'exam-11': {
    name: [t`~ให้พิกัด $x$ เป็น $t$ เมื่อ $t>0$`, t`~จุดสัมผัสคือ $(t,\,t^2+9)$`],
    curve: [t`y'=2x`, t`m=2t`],
    two: [t`m=\dfrac{(t^2+9)-0}{t-0}`, t`=\dfrac{t^2+9}{t}`],
    answer: [t`2t^2=t^2+9`, t`t^2=9,\quad t=3`, t`m=2(3)=6`],
  },
  'exam-18': {
    deriv: [t`f'(x)=3(x+1)(x-3)`, t`=3x^2-6x-9`],
    ab: [t`f'(x)=3x^2+2ax+b`, t`2a=-6\;\Rightarrow\; a=-3`, t`b=-9`],
    values: [t`f(-1)=-1-3+9+c`, t`=5+c`, t`f(3)=27-27-27+c`, t`=-27+c`],
    answer: [t`(5+c)-(-27+c)`, t`=32`],
  },
  'exam-25': {
    slope: [t`m(x)=y'`, t`=-3x^2+12x+1`],
    max: [t`m'(x)=-6x+12`, t`-6x+12=0`, t`x=2`],
    point: [t`y(2)=-8+24+2+5=23`, t`m(2)=-12+24+1=13`],
    answer: [t`y-23=13(x-2)`, t`y=13x-3`, t`x=0\;\Rightarrow\; y=-3`],
  },
  'exam-32': {
    line: [t`y'=2x,\quad y'(3)=6`, t`y-9=6(x-3)`, t`y=6x-9`],
    bounds: [t`~ซ้าย: แกน $Y$ คือ $x=0$`, t`~ขวา: จุดสัมผัส $x=3$`],
    diff: [t`x^2-(6x-9)`, t`=(x-3)^2\ge 0`],
    answer: [t`\left[\dfrac{x^3}{3}-3x^2+9x\right]_0^3`, t`=9-27+27`, t`=9`],
  },
  'exam-03': {
    left: [t`a(-1)+1=(-1)^2+b`, t`-a+1=1+b`, t`b=-a`],
    right: [t`2^2+b=3(2)+a`, t`4+b=6+a`, t`b=a+2`],
    solve: [t`-a=a+2`, t`a=-1`, t`b=1`],
    answer: [t`f(0)=0^2+1=1`, t`f(4)=3(4)-1=11`, t`f(0)+f(4)=12`],
  },
  'exam-10': {
    x: [t`2x+1=5`, t`x=2`],
    diff: [t`\left[f(2x+1)\right]'=(x^3+4x)'`, t`f'(2x+1)\cdot 2=3x^2+4`],
    value: [t`f(5)=2^3+4(2)`, t`=16`],
    slope: [t`2f'(5)=3(2)^2+4`, t`2f'(5)=16`, t`f'(5)=8`],
    answer: [t`f(5)+f'(5)`, t`16+8=24`],
  },
  'exam-17': {
    point: [t`h(1)=\sqrt{1^2+f(1)}`, t`=\sqrt{1+8}`, t`=3`],
    derive: [t`(\sqrt u)'=\dfrac{u'}{2\sqrt u}`, t`h'(x)=\dfrac{2x+f'(x)}{2\sqrt{x^2+f(x)}}`],
    slope: [t`h'(1)=\dfrac{2+10}{2\cdot 3}`, t`=2`],
    answer: [t`y-3=2(x-1)`, t`y=2x+1`, t`x=0\;\Rightarrow\; y=1`],
  },
  'exam-24': {
    first: [t`f'(x)=\int(6x-6)\,dx`, t`=3x^2-6x+C`],
    c: [t`f'(3)=27-18+C=0`, t`C=-9`],
    second: [t`f(x)=\int(3x^2-6x-9)\,dx`, t`=x^3-3x^2-9x+D`],
    d: [t`f(3)=27-27-27+D`, t`-27+D=-20`, t`D=7`],
    answer: [t`f(1)=1-3-9+7`, t`=-4`],
  },
  'exam-31': {
    rate: [t`(60-2t)-(10+3t)`, t`=50-5t`],
    time: [t`50-5t=0`, t`t=10`, t`~ก่อน $t=10$ บวก หลังจากนั้นลบ`],
    answer: [t`\int_0^{10}(50-5t)\,dt`, t`=\left[50t-\dfrac52t^2\right]_0^{10}`, t`=500-250=250`],
  },
  'exam-02': {
    conj: [t`(\sqrt x-1)(\sqrt x+1)=x-1`, t`\dfrac{1}{\sqrt x-1}=\dfrac{\sqrt x+1}{x-1}`],
    split: [t`(\sqrt x+1)\cdot\dfrac{f(x)+x^2-1}{x-1}`, t`(\sqrt x+1)\left[\dfrac{f(x)}{x-1}+\dfrac{x^2-1}{x-1}\right]`],
    second: [t`\dfrac{(x-1)(x+1)}{x-1}=x+1`, t`\lim_{x\to 1}(x+1)=2`],
    answer: [t`(\sqrt1+1)(6+2)`, t`=2\cdot 8`, t`=16`],
  },
  'exam-09': {
    iso: [t`g(x)=\dfrac{f(x)}{x^2-1}`, t`f(x)=(x^2-1)\,g(x)`],
    diff: [t`(uv)'=u'v+uv'`, t`f'(x)=2x\,g(x)+(x^2-1)\,g'(x)`],
    answer: [t`f'(2)=4\,g(2)+3\,g'(2)`, t`=4(2)+3(-3)`, t`=-1`],
  },
  'exam-16': {
    split: [t`\dfrac{f(3+h)-f(3)}{h}`, t`-\dfrac{f(3-2h)-f(3)}{h}`],
    slope: [t`f'(3)-(-2)f'(3)=12`, t`3f'(3)=12`, t`f'(3)=4`],
    chain: [t`(x^2-1)'=2x`, t`g'(x)=f'(x^2-1)\cdot 2x`],
    answer: [t`g'(2)=f'(3)\cdot 4`, t`=4\cdot 4`, t`=16`],
  },
  'exam-23': {
    roots: [t`f'(-2)=0`, t`f'(4)=0`],
    deriv: [t`f(x)=x^3+ax^2+bx+1`, t`f'(x)=3x^2+2ax+b`],
    ab: [t`f'(x)=3(x+2)(x-4)`, t`=3x^2-6x-24`, t`2a=-6\;\Rightarrow\; a=-3`, t`b=-24`],
    answer: [t`f(1)=1-3-24+1`, t`=-25`],
  },
  'exam-30': {
    spot: [t`\left[x\,f(x)\right]'`, t`=1\cdot f(x)+x\,f'(x)`],
    anti: [t`\left[x\,f(x)\right]_1^3`, t`=3f(3)-1f(1)`],
    answer: [t`3(6)-1(4)`, t`=18-4`, t`=14`],
  },
}
