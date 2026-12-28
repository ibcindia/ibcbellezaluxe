<?php
/**
 * Template for the legacy IBC Short Film Festival page.
 * Automatically applies to the imported page slug: short-film-festival-html.
 */
if (!defined('ABSPATH')) { exit; }
get_header();
?>
<style>
.ibc-sff{--sff-green:#102c27;--sff-gold:#c6a56a;--sff-cream:#fbfaf7;color:#171916;background:var(--sff-cream);font-family:inherit}
.ibc-sff *{box-sizing:border-box}
.ibc-sff .sff-hero{min-height:590px;display:flex;align-items:center;padding:80px max(7%,calc((100% - 1180px)/2));color:#fff;background:linear-gradient(90deg,rgba(8,16,14,.91),rgba(8,16,14,.48)),url('https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=2000&q=85') center/cover}
.ibc-sff .sff-hero-inner{max-width:760px}
.ibc-sff .sff-eyebrow{color:var(--sff-gold);font-size:11px;font-weight:700;letter-spacing:4px;margin:0 0 22px}
.ibc-sff h1,.ibc-sff h2,.ibc-sff h3{font-family:"Playfair Display",Georgia,serif}
.ibc-sff .sff-hero h1{font-size:clamp(48px,7vw,88px);line-height:1.02;font-weight:500;color:#fff;margin:0 0 24px}
.ibc-sff .sff-hero p{max-width:590px;color:#eee;font-size:15px;line-height:1.9;margin:0}
.ibc-sff .sff-btn{display:inline-block;background:var(--sff-gold);color:#10231e!important;padding:16px 27px;margin-top:30px;text-decoration:none;font-size:11px;font-weight:800;letter-spacing:1.5px}
.ibc-sff .sff-section{padding:78px 7%;text-align:center}
.ibc-sff .sff-inner{max-width:1180px;margin:auto}
.ibc-sff .sff-label{font-size:10px;letter-spacing:4px;font-weight:800;color:#9a7440;margin:0 0 14px}
.ibc-sff h2{font-size:clamp(34px,4.5vw,54px);font-weight:500;color:var(--sff-green);margin:0 0 18px}
.ibc-sff .sff-intro{max-width:770px;margin:0 auto;color:#686b66;font-size:14px;line-height:1.95}
.ibc-sff .sff-alt{background:#eee9e2}
.ibc-sff .sff-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:42px;text-align:left}
.ibc-sff .sff-card{background:#fff;padding:30px;border-bottom:3px solid var(--sff-gold);min-height:205px}
.ibc-sff .sff-number{font-family:"Playfair Display",Georgia,serif;font-size:42px;color:var(--sff-gold);line-height:1}
.ibc-sff .sff-card h3{font-size:24px;color:var(--sff-green);margin:15px 0 10px}
.ibc-sff .sff-card p{font-size:13px;color:#70736d;line-height:1.8;margin:0}
.ibc-sff .sff-process{background:#171b19;color:#fff}
.ibc-sff .sff-process h2{color:#fff}
.ibc-sff .sff-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:42px;text-align:left}
.ibc-sff .sff-step{padding:22px 18px;border-top:1px solid #806b50}
.ibc-sff .sff-step strong{font-family:"Playfair Display",Georgia,serif;font-size:36px;color:var(--sff-gold)}
.ibc-sff .sff-step h3{font-family:inherit;font-size:12px;letter-spacing:1.5px;margin:13px 0;color:#fff}
.ibc-sff .sff-step p{font-size:12px;line-height:1.8;color:#c7c9c4;margin:0}
.ibc-sff .sff-cta{background:#eee8df}
.ibc-sff .sff-cta p{color:#686b66;font-size:14px}
.ibc-sff .sff-latest{background:#fff}
.ibc-sff .sff-coming{max-width:760px;margin:28px auto 0;padding:26px;border:1px solid #e7e4dc;color:#777;font-size:13px;line-height:1.8}
@media(max-width:760px){.ibc-sff .sff-hero{min-height:500px;padding:65px 7%}.ibc-sff .sff-cards{grid-template-columns:1fr}.ibc-sff .sff-steps{grid-template-columns:1fr 1fr}.ibc-sff .sff-section{padding:62px 7%}}
@media(max-width:460px){.ibc-sff .sff-steps{grid-template-columns:1fr}}
</style>
<main class="ibc-sff">
  <section class="sff-hero">
    <div class="sff-hero-inner">
      <p class="sff-eyebrow">A CELEBRATION OF CINEMA &amp; CREATIVITY</p>
      <h1>Stories that<br>move the world.</h1>
      <p>A platform for filmmakers, storytellers and creative minds to present their cinematic vision. Bring your story to the screen and become part of the IBC Short Film Festival.</p>
      <a class="sff-btn" href="<?php echo esc_url(home_url('/film-application.html')); ?>">FILL FORM HERE &nbsp; →</a>
    </div>
  </section>
  <section class="sff-section">
    <div class="sff-inner">
      <p class="sff-label">THE FESTIVAL</p>
      <h2>Where Every Story Finds Its Stage</h2>
      <p class="sff-intro">IBC Short Film Festival, presented by International Broadcasting Corporation, celebrates independent cinema, original storytelling and emerging filmmaking talent. We invite individuals, directors, producers and production companies to submit their films for consideration.</p>
    </div>
  </section>
  <section class="sff-section sff-alt">
    <div class="sff-inner">
      <p class="sff-label">WHO CAN APPLY</p>
      <h2>Three Ways to Enter</h2>
      <p class="sff-intro">Applications are invited from the following applicant categories.</p>
      <div class="sff-cards">
        <article class="sff-card"><div class="sff-number">01</div><h3>Individual</h3><p>Independent filmmakers and individual creators submitting their own short films.</p></article>
        <article class="sff-card"><div class="sff-number">02</div><h3>Producer / Production Company</h3><p>Producers and production houses presenting professionally produced short films.</p></article>
        <article class="sff-card"><div class="sff-number">03</div><h3>Director</h3><p>Film directors showcasing their creative vision, direction and storytelling.</p></article>
      </div>
    </div>
  </section>
  <section class="sff-section sff-process">
    <div class="sff-inner">
      <p class="sff-label">HOW IT WORKS</p>
      <h2>Your Journey Begins Here</h2>
      <div class="sff-steps">
        <article class="sff-step"><strong>01</strong><h3>REGISTER</h3><p>Complete the online application form with your details.</p></article>
        <article class="sff-step"><strong>02</strong><h3>VERIFICATION</h3><p>Your application will be reviewed by the festival team.</p></article>
        <article class="sff-step"><strong>03</strong><h3>CONFIRMATION</h3><p>Follow the instructions shared after application approval.</p></article>
        <article class="sff-step"><strong>04</strong><h3>FILM SUBMISSION</h3><p>Submit your film link and required promotional posters.</p></article>
      </div>
    </div>
  </section>
  <section class="sff-section sff-cta">
    <div class="sff-inner">
      <p class="sff-label">SUBMISSIONS OPEN</p>
      <h2>Let Your Film Be Seen.</h2>
      <p>Your story deserves an audience. Take the first step today.</p>
      <a class="sff-btn" href="<?php echo esc_url(home_url('/film-application.html')); ?>">FILL FORM HERE &nbsp; →</a>
    </div>
  </section>
  <section class="sff-section sff-latest">
    <div class="sff-inner">
      <p class="sff-label">FROM THE FESTIVAL</p>
      <h2>Latest Festival Stories</h2>
      <p class="sff-coming">Festival stories will appear here as IBC publishes and connects the relevant articles to this section.</p>
    </div>
  </section>
</main>
<?php get_footer(); ?>
