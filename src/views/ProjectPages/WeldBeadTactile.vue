<script setup>
import BackButton from '../../components/BackButton.vue';
import planImg from '../../assets/ProjectImages/Weld_PlanOverlay.jpg';
import gelImg from '../../assets/ProjectImages/Weld_GelTouches.jpg';
import rebuildImg from '../../assets/ProjectImages/Weld_3DRebuild.png';
import trackingImg from '../../assets/ProjectImages/Weld_PhotoTracking.png';
import demoImg from '../../assets/ProjectImages/Weld_LiveDemo.jpg';
</script>

<template>
  <div class="project-details">
    <BackButton />
    <h1>Feeling the Weld</h1>
    <div class="paper-badge">VISUO-TACTILE SENSING · CMU</div>

    <p>
      <strong>Agentic Visuo-Tactile Surface Inspection: weld bead height from a camera and a few GelSight touches</strong>
    </p>

    <div class="paper-links">
      <a class="external-link" href="https://github.com/rumilog/gelsight_vision" target="_blank" rel="noopener">View the Code (GitHub)</a>
    </div>

    <div class="project-info">
      <p><strong>Lab:</strong> Mechanical and AI Laboratory, Carnegie Mellon University</p>
      <p><strong>Hardware:</strong> UR20 Arm, GelSight Tactile Sensor, Intel RealSense D555</p>
      <p><strong>Tools:</strong> Python, ROS 2, Computer Vision, 3D Reconstruction</p>
    </div>

    <h2>Overview</h2>
    <p>
      Before a weld is ground down, the grinding team needs to know how tall the bead stands above the plate along its whole length. A laser scanner measures this accurately but is slow and offline. A depth camera is fast, but its noise is larger than the bead itself. Touching the bead everywhere with a tactile sensor is accurate but takes 5–10 seconds per touch. This project combines the two: <strong>look everywhere with a camera, feel a few spots with a GelSight sensor, and rebuild the bead in between</strong>.
    </p>

    <h2>How It Works</h2>
    <ol>
      <li><strong>Look.</strong> A UR20 arm photographs the plate with an Intel D555 camera. The plate corners give a coordinate frame in millimeters, and the bead line is segmented in the image.</li>
      <li><strong>Plan.</strong> Touch stations are spaced tip to tip along the bead, plus reference touches on the plate beside it to set zero height.</li>
      <li><strong>Feel.</strong> At each station the GelSight presses on the bead. The robot's height gives the bead height, the gel image shows where the crown is and how wide the contact is, and the gel depth captures fine surface texture.</li>
      <li><strong>Correct.</strong> The arm overshoots after its force trip, more on a narrow bead than on flat plate. A per-bead correction estimated from the robot's own data cuts that error from 0.7–1.6 mm to 0.1–0.5 mm.</li>
      <li><strong>Rebuild.</strong> Heights are interpolated along the bead, the path between touches is traced in the photo, and the gel's fine texture is added on top.</li>
      <li><strong>Check.</strong> The rebuild is compared against a Keyence laser scan as ground truth.</li>
    </ol>

    <div class="paper-figure-row">
      <figure class="paper-figure">
        <img :src="planImg" alt="Camera image of a weld bead with planned touch stations overlaid" />
        <figcaption>The touch plan on the camera image: green boxes are bead stations, yellow boxes are plate references.</figcaption>
      </figure>
      <figure class="paper-figure">
        <img :src="rebuildImg" alt="3D height maps of a curved weld bead from different methods" />
        <figcaption>Curved bead: raw gel mosaic, dense rebuild, 5-touch rebuild, and the Keyence laser scan (front).</figcaption>
      </figure>
    </div>

    <figure class="paper-figure">
      <img :src="gelImg" alt="Five GelSight tactile images of a weld bead" />
      <figcaption>The GelSight images from five touches along a diagonal bead.</figcaption>
    </figure>

    <h2>Touch-Taught Photo Tracking</h2>
    <p>
      The camera's estimate of where the bead is can be off by 3–9 mm, but it still shows <em>how</em> the bead curves. At each touch, the system cuts a cross-profile from the photo where the GelSight says the bead is, builds a shared template from those profiles, and slides it along the bead to trace the path between touches. Because the photo is only asked where the pattern goes, its absolute error cancels out. On a curved bead with five touches, this cut the bead-path error from 1.24 mm to 0.59 mm.
    </p>

    <figure class="paper-figure">
      <img :src="trackingImg" alt="Photo-tracked bead path compared with straight interpolation and the laser scan" />
      <figcaption>Curved bead: a straight line between touches cuts the curve, while the photo-tracked path follows the laser-scan centerline.</figcaption>
    </figure>

    <h2>Results</h2>
    <p>Compared with the Keyence laser scan, on three beads 1.3–2.3 mm tall:</p>
    <ul>
      <li>With just <strong>5 touches</strong>, the crown height was within <strong>0.08–0.22 mm</strong>.</li>
      <li>Height over the whole bead was within <strong>0.21–0.54 mm</strong>, better than stitching the raw GelSight images together (0.36–0.66 mm).</li>
      <li>Adding the gel's fine texture made the surface relief match the laser scan much more closely (correlation 0.18–0.35, versus 0.06–0.10 for the raw mosaic).</li>
      <li>Beyond about five touches, extra touches stop helping, because the remaining error comes from the arm's overshoot.</li>
    </ul>

    <h2>Live Demo</h2>
    <p>
      A browser dashboard follows the robot as it works: the touch plan on the photo, the latest gel image and height calculation, the height map rebuilt after every touch, and a live comparison against the laser scan.
    </p>

    <figure class="paper-figure">
      <img :src="demoImg" alt="Screenshot of the live bead-height demo dashboard" />
      <figcaption>The live demo dashboard during a five-touch run.</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.project-details ol {
  margin: 20px 0;
  padding-left: 30px;
}

.project-details ol li {
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 10px;
}
</style>
