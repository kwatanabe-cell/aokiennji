'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
const stories = [
  {
    name: 'THE STATION',
    title: '旅の、はじまり。',
    text: '時計のあるホーム、木の梁、静かに待つ横顔。レトロな駅を描いた一枚は、港町へ向かう旅の始まりを思わせます。日常から少し離れて、心の向くままに街を歩く。そんな時間に寄り添う、潮風レモネードのビジュアルです。',
    detail: '木のぬくもりと淡い光が印象的な、駅の風景。',
    position: '0%',
  },
  {
    name: 'THE HARBOR',
    title: '潮風の、午後。',
    text: '煉瓦の壁と、水辺に架かる橋。淡い空を背景に、レモネードのボトルを手にした女性を描いています。レトロな建物を巡り、海辺で足を止める午後。門司港の散策を思わせる、やわらかな色合いの一枚です。',
    detail: '煉瓦色、空の青、レモン色が重なる、昼の港の風景。',
    position: '50%',
  },
  {
    name: 'THE NIGHT',
    title: '海峡に、灯る。',
    text: '夜の海に浮かぶ街の灯りと、光をまとった橋。窓辺でボトルを手に、外を眺める女性を描いた一枚です。一日の終わりに、旅の景色を振り返るような静けさ。昼の港とは違う表情を楽しめる、夜のビジュアルです。',
    detail: '深い紺ときらめく光が描く、夜の海峡。',
    position: '100%',
  },
];
export default function LemonStoryCarousel() {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const slide = stories[index];
  const change = (next: number) => setIndex((next + stories.length) % stories.length);
  return (
    <section
      className="az-carousel"
      aria-roledescription="カルーセル"
      aria-label="潮風レモネードの3つのビジュアル"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          change(index + 1);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          change(index - 1);
        }
      }}
    >
      <div
        className="az-carousel-image"
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (start.current === null) return;
          const distance = e.changedTouches[0].clientX - start.current;
          if (Math.abs(distance) > 45) change(index + (distance < 0 ? 1 : -1));
          start.current = null;
        }}
      >
        <Image
          src="/images/cafe/shiokaze-stories.png"
          alt={`${slide.title} ${slide.detail}`}
          fill
          unoptimized
          sizes="(max-width:760px) 100vw, 50vw"
          style={{ objectPosition: slide.position }}
        />
        <span className="az-carousel-image-label">
          0{index + 1} / {slide.name}
        </span>
      </div>
      <div className="az-carousel-copy">
        <div aria-live="polite" aria-atomic="true">
          <p className="az-eyebrow">VISUAL STORY / 0{index + 1}</p>
          <h3>{slide.title}</h3>
          <p>{slide.text}</p>
          <p className="az-carousel-detail">{slide.detail}</p>
        </div>
        <div className="az-carousel-controls">
          <button type="button" onClick={() => change(index - 1)} aria-label="前のイラストへ">
            <ArrowLeft size={19} />
          </button>
          <span className="az-carousel-count">
            0{index + 1}
            <small> / 03</small>
          </span>
          <button type="button" onClick={() => change(index + 1)} aria-label="次のイラストへ">
            <ArrowRight size={19} />
          </button>
        </div>
        <div className="az-carousel-dots" role="group" aria-label="イラストを選択">
          {stories.map((s, i) => (
            <button
              key={s.name}
              type="button"
              aria-label={`${i + 1}枚目：${s.title}`}
              aria-pressed={index === i}
              onClick={() => change(i)}
            >
              <span />0{i + 1}
            </button>
          ))}
        </div>
        <span className="az-note">左右のボタン、番号、スワイプで切り替えられます。</span>
      </div>
    </section>
  );
}
