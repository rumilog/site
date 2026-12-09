<script setup>
import BackButton from '../../components/BackButton.vue';
import landVideo from '../../assets/ProjectVideos/Hydrofoil_LandTest.mp4';
import lakeVideo from '../../assets/ProjectVideos/Hydrofoil_LakeTest.mp4';
import pivotVideo from '../../assets/ProjectVideos/Hydrofoil_Pivot.mp4';
import noPivotVideo from '../../assets/ProjectVideos/Hydrofoil_NoPivot.mp4';
import teamImg from '../../assets/ProjectImages/Hydrofoil_Team.jpg';
import poolRigImg from '../../assets/ProjectImages/Hydrofoil_PoolRig.jpg';
import rigCadImg from '../../assets/ProjectImages/Hydrofoil_RigCAD.jpg';
import foilCadImg from '../../assets/ProjectImages/Hydrofoil_FoilCAD.png';
import crossSectionImg from '../../assets/ProjectImages/Hydrofoil_CrossSection.png';
import speedImg from '../../assets/ProjectImages/Hydrofoil_Speed.png';
import distanceImg from '../../assets/ProjectImages/Hydrofoil_DistancePerPump.png';
import finalFoilImg from '../../assets/ProjectImages/Hydrofoil_FinalFoil.jpg';
import crankImg from '../../assets/ProjectImages/Hydrofoil_Crank.jpg';
import crankVideo from '../../assets/ProjectVideos/Hydrofoil_CrankBench.mp4';
import reportPDF from '../../assets/ProjectImages/Hydrofoil_Report.pdf';
</script>

<template>
  <div class="project-details">
    <BackButton />
    <h1>Soft Surfboard Hydrofoil</h1>
    <div class="paper-badge">SOFT ROBOTICS · CMU</div>

    <p>
      <strong>Hydrofoil Propulsion Through Soft Materials</strong><br />
      <span class="paper-authors"><strong>Rumi Loghmani</strong>, Andres Castrillon, Sean Harris, Yigit Menguc</span>
    </p>

    <div class="paper-links">
      <a class="external-link" :href="reportPDF" target="_blank" rel="noopener">Read the Report (PDF)</a>
    </div>

    <div class="project-info">
      <p><strong>Course:</strong> Soft Robotics, Carnegie Mellon University</p>
      <p><strong>Tools:</strong> Fusion 360, TPU 3D Printing, Raspberry Pi, Python</p>
    </div>

    <figure class="paper-figure">
      <img :src="teamImg" alt="The team holding the hydrofoil test rig outdoors" />
      <figcaption>The team with the test rig before a lake test.</figcaption>
    </figure>

    <h2>Overview</h2>
    <p>
      All three of us surf, and pump-foiling is one of the hardest parts of the sport to learn. To glide over flat water on a pump hydrofoil, the rider has to coordinate a full-body motion that both pitches and heaves the foil. We asked whether a <strong>soft, compliant foil</strong> could do the pitching on its own, so that a simple up-and-down pumping motion would be enough to move forward.
    </p>

    <h2>Design and Fabrication</h2>
    <p>
      The foil was inspired by sea turtle flippers and existing hydrofoil wings. We modeled it in Fusion 360, printed it in three sections from flexible 95A TPU, and glued it around three aluminum spars that stiffen it along the span. Most of the cross-section is hollow, so the trailing edge can flex up and down to produce thrust while the wing keeps an airfoil profile for lift. An optional pivot joint lets the whole foil pitch even more.
    </p>

    <div class="paper-figure-row">
      <figure class="paper-figure">
        <img :src="foilCadImg" alt="CAD model of the soft hydrofoil" />
        <figcaption>The final soft foil in CAD.</figcaption>
      </figure>
      <figure class="paper-figure">
        <img :src="crossSectionImg" alt="Cross-section of the soft hydrofoil showing the spars and hollow trailing edge" />
        <figcaption>Cross-section: aluminum spars in the leading edge, and a thin, flexible trailing edge.</figcaption>
      </figure>
    </div>

    <figure class="paper-figure">
      <img :src="finalFoilImg" alt="Top view of the final soft hydrofoil with the pivot mount at its center" />
      <figcaption>The final soft foil from above, with the mounting point at its center.</figcaption>
    </figure>

    <h2>Test Rig</h2>
    <p>
      To test the foils in a repeatable way, we built a translating rig. The foil hangs from a carriage that rolls freely on V-slot wheels along a 2 m aluminum extrusion, and a brushed gearmotor drives a crankshaft that pumps the foil straight up and down. A Raspberry Pi Zero running a Python script sets the motor speed through a BTS7960 motor driver, powered by a 6S LiPo and controlled over SSH from a laptop. Because the rig only pumps vertically, any forward motion has to come from the foil flexing.
    </p>

    <div class="paper-figure-row">
      <figure class="paper-figure">
        <img :src="rigCadImg" alt="CAD of the test rig spanning a pool" />
        <figcaption>Rig concept: the rail spans the pool and the foil pumps underwater.</figcaption>
      </figure>
      <figure class="paper-figure">
        <img :src="poolRigImg" alt="The test rig over the pool" />
        <figcaption>The rig over the pool, with the crankshaft and motor on the carriage.</figcaption>
      </figure>
    </div>

    <div class="paper-figure-row">
      <figure class="paper-figure">
        <img :src="crankImg" class="tall-img" alt="Close-up of the crankshaft mechanism on the carriage" />
        <figcaption>The crankshaft mechanism that turns the motor's rotation into vertical pumping.</figcaption>
      </figure>
      <figure class="paper-figure">
        <video controls muted loop playsinline class="project-video" :src="crankVideo" preload="metadata"></video>
        <figcaption>Bench test of the crank pumping the foil mount up and down.</figcaption>
      </figure>
    </div>

    <div class="video-container">
      <video controls muted playsinline class="project-video" :src="landVideo" preload="metadata">
        Your browser does not support the video tag.
      </video>
    </div>
    <p class="video-caption">Testing the crank mechanism on land.</p>

    <div class="video-container">
      <video controls muted playsinline class="project-video" :src="lakeVideo" preload="metadata">
        Your browser does not support the video tag.
      </video>
    </div>
    <p class="video-caption">Lake test: vertical pumping alone was enough to push the foil forward along the rail, but murky water made the foil hard to film.</p>

    <h2>Pool Testing</h2>
    <p>
      For the final tests we went back to the pool and filmed underwater with a GoPro. We ran the same foil in two configurations, <strong>with the pivot joint</strong> (softer attachment) and <strong>rigidly mounted</strong>, at ten motor speeds each, and timed how long the foil took to travel a fixed distance. To compare them, we defined a figure of merit: velocity divided by pumping frequency, which is how far the foil travels per pump, much like miles per gallon for a car.
    </p>

    <div class="paper-figure-row">
      <figure class="paper-figure">
        <video controls muted loop playsinline class="project-video" :src="pivotVideo" preload="metadata"></video>
        <figcaption>With the pivot joint: the whole foil pitches as it pumps.</figcaption>
      </figure>
      <figure class="paper-figure">
        <video controls muted loop playsinline class="project-video" :src="noPivotVideo" preload="metadata"></video>
        <figcaption>Rigidly mounted: only the soft trailing edge flexes.</figcaption>
      </figure>
    </div>

    <h2>Results</h2>
    <ul>
      <li>The foil with the pivot moved forward at <strong>lower pumping frequencies</strong>; the rigidly mounted foil only moved above 1 Hz.</li>
      <li>The rigidly mounted foil reached the higher top speed: <strong>0.33 m/s</strong>, more than twice the pivot foil's 0.16 m/s.</li>
      <li>The pivot foil's distance per pump stayed <strong>more consistent</strong> across frequencies.</li>
    </ul>
    <p>
      Like choosing between a longboard and a shortboard, this suggests riders could pick a softer foil that is easier to get moving, or a stiffer one with a higher top speed.
    </p>

    <div class="paper-figure-row">
      <figure class="paper-figure">
        <img :src="speedImg" alt="Plot of speed versus driving frequency for both foils" />
        <figcaption>Speed vs pumping frequency.</figcaption>
      </figure>
      <figure class="paper-figure">
        <img :src="distanceImg" alt="Plot of distance per pump versus driving frequency for both foils" />
        <figcaption>Distance per pump (the figure of merit) vs pumping frequency.</figcaption>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.video-caption {
  text-align: center;
  font-size: 0.95rem;
  color: #333;
  margin-top: -20px;
}

.paper-figure .tall-img,
.paper-figure .project-video {
  max-height: 520px;
  width: auto;
  max-width: 100%;
}
</style>
