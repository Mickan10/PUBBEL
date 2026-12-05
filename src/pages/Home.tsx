import { useState } from 'react'
import { Link } from 'react-router-dom'
import SantaSleigh from '../components/SantaSleigh'
import FireworkBurst from '../components/FireworkBurst'
import { splashAlreadySeen } from '../splash'
import { getSeason } from '../season'
import s from './Home.module.css'
import disneyImg from '../assets/disney.jpg'

export default function Home() {
  const [santaDelay] = useState(() => (splashAlreadySeen() ? 0.8 : 4.6))
  const season = getSeason()

  return (
    <main className={s.page}>

      <div className={`${s.grid} ${season ? '' : s.gridNoSeason}`}>

        {season === 'christmas' && (
          <Link to="/quiz/christmas" className={`${s.cell} ${s.season} ${s.christmas}`}>
            <div className={s.christmas_snow} />
            <SantaSleigh className={s.santa} style={{ animationDelay: `${santaDelay}s` }} />
            <h2 className={s.christmas_title}>CHRISTMAS</h2>
            <p className={s.christmas_sub}>tomtar · julmat · jullåtar</p>
          </Link>
        )}

        {season === 'newyear' && (
          <Link to="/quiz/nyar" className={`${s.cell} ${s.season} ${s.nyar}`}>
            <FireworkBurst color="#FFD60A" className={s.nyar_burst} style={{ right: '8%', top: '14%', width: '15%', animationDelay: `${santaDelay}s` }} />
            <FireworkBurst color="#FF2D95" className={s.nyar_burst} style={{ right: '24%', top: '42%', width: '10%', animationDelay: `${santaDelay + 0.7}s` }} />
            <FireworkBurst color="#00CCDD" className={s.nyar_burst} style={{ right: '40%', top: '10%', width: '8%', animationDelay: `${santaDelay + 1.4}s` }} />
            <h2 className={s.nyar_title}>NYÅR</h2>
            <p className={s.nyar_sub}>fyrverkerier · champagne · nedräkning</p>
          </Link>
        )}

        <Link to="/quiz/disney" className={`${s.cell} ${s.disney}`}
          style={{ backgroundImage: `linear-gradient(rgba(255,0,110,0.5), rgba(255,0,110,0.5)), url(${disneyImg})` }}>
          <div className={s.disney_circle} />
          <h2 className={s.disney_title}>DISNEY</h2>
          <p className={s.disney_sub}>prinsessor · skurkar · klassiker</p>
        </Link>

        <Link to="/quiz/rock" className={`${s.cell} ${s.rock}`}>
          <h2 className={s.rock_title}>ROCK</h2>
          <p className={s.rock_sub}>gitarrer · legender · arenarock</p>
          <div className={s.rock_line} />
        </Link>

        <Link to="/quiz/country" className={`${s.cell} ${s.country}`}>
          <div className={s.country_dots} />
          <h2 className={s.country_title}>COUNTRY</h2>
          <p className={s.country_sub}>cowboyboots · Nashville · fiol</p>
        </Link>

        <Link to="/quiz/varlden" className={`${s.cell} ${s.varlden}`}>
          <div className={s.varlden_ring} />
          <div className={s.varlden_ring2} />
          <h2 className={s.varlden_title}>VÄRLDEN</h2>
          <p className={s.varlden_sub}>länder · huvudstäder · kuriosa</p>
        </Link>

        <Link to="/quiz/film" className={`${s.cell} ${s.film}`}>
          <div className={s.film_stripe} />
          <h2 className={s.film_title}>FILM &amp; TV</h2>
          <p className={s.film_sub}>repliker · skådisar · klassiker</p>
        </Link>

        <Link to="/quiz/sport" className={`${s.cell} ${s.sport}`}>
          <div className={s.sport_circle} />
          <h2 className={s.sport_title}>SPORT</h2>
          <p className={s.sport_sub}>matcher · rekord · legender</p>
        </Link>

        <Link to="/quiz/historia" className={`${s.cell} ${s.historia}`}>
          <h2 className={s.hist_title}>HISTORIA</h2>
          <p className={s.hist_sub}>kungar · krig · årtal</p>
        </Link>

        <Link to="/quiz/musik" className={`${s.cell} ${s.musik}`}>
          <div className={s.musik_bars}>
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className={s.musik_bar}
                style={{ height: `${25 + Math.abs(Math.sin(i * 1.3) * 60)}%` }} />
            ))}
          </div>
          <h2 className={s.musik_title}>MUSIK</h2>
          <p className={s.musik_sub}>artister · hits · genrer</p>
        </Link>

        <Link to="/quiz/mat" className={`${s.cell} ${s.mat}`}>
          <div className={s.mat_dots} />
          <h2 className={s.mat_title}>MAT &amp; DRYCK</h2>
          <p className={s.mat_sub}>rätter · dryck · kök</p>
        </Link>

        <Link to="/quiz/vetenskap" className={`${s.cell} ${s.vetenskap}`}>
          <div className={s.sci_grid} />
          <div className={s.sci_orb} />
          <h2 className={s.sci_title}>VETENSKAP</h2>
          <p className={s.sci_sub}>rymden · fakta · upptäckter</p>
        </Link>

        <Link to="/quiz/natur" className={`${s.cell} ${s.natur}`}>
          <div className={s.natur_blob} />
          <h2 className={s.natur_title}>NATUR</h2>
          <p className={s.natur_sub}>djur · växter · vildmark</p>
        </Link>

        <Link to="/quiz/teknik" className={`${s.cell} ${s.teknik}`}>
          <div className={s.tek_lines} />
          <h2 className={s.tek_title}>TEKNIK</h2>
          <p className={s.tek_sub}>prylar · appar · framtid</p>
        </Link>

        {/* ── 14 GEN Z vs MIL ──────────── 2×1 lila */}
        <Link to="/quiz/genz" className={`${s.cell} ${s.genz}`}>
          <div className={s.genz_lines} />
          <h2 className={s.genz_title}>GEN Z VS<span className={s.brMobile}><br /></span> MILLENNIALS</h2>
          <p className={s.genz_sub}>slang · vibes · referenser</p>
        </Link>

        {/* ── 13 SCHLÄTTA ──────────────── 1×1 grön */}
        <Link to="/quiz/schlatta" className={`${s.cell} ${s.schlatta}`}>
          <div className={s.schlatta_bg} />
          <h2 className={s.schlatta_title}>SCHLÄTTA</h2>
          <p className={s.schlatta_sub}>landet · slätten · lokalkoll</p>
        </Link>

        {/* ── 16 DAMER VS GUBBAR ────────── 2×1 korall */}
        <Link to="/quiz/damer_gubbar" className={`${s.cell} ${s.damer}`}>
          <div className={s.damer_split} />
          <h2 className={s.damer_title}>DAMER<span className={s.brMobile}><br /></span> VS GUBBAR</h2>
          <p className={s.damer_sub}>verktyg · smink · bilar</p>
        </Link>

        {/* ── 17 VEM SA DET? ────────────── 1×1 guld */}
        <Link to="/quiz/citat" className={`${s.cell} ${s.citat}`}>
          <div className={s.citat_marks} />
          <h2 className={s.citat_title}>VEM SA DET?</h2>
          <p className={s.citat_sub}>citat · repliker · kändisar</p>
        </Link>

        {/* ── 18 DETTA BÖR DU VETA ──────── 1×1 himmelsblå */}
        <Link to="/quiz/livskunskap" className={`${s.cell} ${s.livs}`}>
          <div className={s.livs_dot} />
          <h2 className={s.livs_title}>DETTA BÖR<span className={s.brMobile}><br /></span> DU VETA</h2>
          <p className={s.livs_sub}>vardag · lagar · koll</p>
        </Link>

        {/* ── 19 DEJT & DATING ──────────── 2×1 rosa */}
        <Link to="/quiz/dejt" className={`${s.cell} ${s.dejt}`}>
          <div className={s.dejt_hearts} />
          <h2 className={s.dejt_title}>DEJT &amp;<span className={s.brMobile}><br /></span> DATING</h2>
          <p className={s.dejt_sub}>appar · swipes · kärlek</p>
        </Link>

        {/* ── 20 80- & 90-TAL ────────────── 3×1 neon */}
        <Link to="/quiz/retro" className={`${s.cell} ${s.retro}`}>
          <div className={s.retro_grid} />
          <h2 className={s.retro_title}>80- &amp; 90-TAL</h2>
          <p className={s.retro_sub}>musik · film · nostalgi</p>
        </Link>

      </div>
    </main>
  )
}
