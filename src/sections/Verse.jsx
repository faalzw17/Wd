import Reveal from '../components/Reveal'
import { Blossom } from '../components/Sakura'

export default function Verse() {
  return (
    <section className="section text-center">
      <Reveal from="up">
        <p className="font-serif text-xl italic">Assalamu'alaikum Warahmatullahi Wabarakatuh.</p>
        <p className="mt-5 font-light leading-relaxed">Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami.</p>
        <p className="mt-4 font-light leading-relaxed">Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.</p>
      </Reveal>
      <Reveal from="scale" className="relative mt-10">
        <Blossom size={52} className="absolute -left-3 -top-5 z-10" />
        <Blossom size={40} className="absolute -bottom-4 -right-2 z-10" delay={0.6} />
        <figure className="card !py-9">
          <p lang="ar" dir="rtl" className="font-arab text-3xl leading-[2.2]">وَمِنْ كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُوْنَ ۝٤٩</p>
          <p className="mt-5 font-serif text-lg italic">"Segala sesuatu Kami ciptakan berpasang-pasangan agar kamu mengingat (kebesaran Allah)."</p>
          <figcaption className="label mt-4">Surah Adz-Dzariyat Ayat 49</figcaption>
        </figure>
      </Reveal>
    </section>
  )
}
