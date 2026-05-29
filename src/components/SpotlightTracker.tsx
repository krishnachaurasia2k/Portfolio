import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";

interface PhysicsBody {
  x: number;           // 3D world coordinate X
  y: number;           // 3D world coordinate Y
  z: number;           // 3D world coordinate Z (depth: 10 = close, 150 = far)
  vx: number;          // velocity vector X
  vy: number;          // velocity vector Y
  vz: number;          // velocity vector Z (drift)
  baseRadius: number;  // base unscaled size
  label: string;       // name of technology stack
  type: "sphere" | "keycap";
  color: string;       // brand themed color accent
  rotationZ: number;   // axis rotation
  spinZ: number;       // axis rotation spin speed
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  gravity: number;
}

interface Star {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  alpha: number;
}

interface SpotlightTrackerProps {
  onSelectBody: (body: { label: string; color: string; type: string }) => void;
}

export default function SpotlightTracker({ onSelectBody }: SpotlightTrackerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth mouse follow physics for the ambient radial spotlights
  const springConfig = { stiffness: 120, damping: 25, mass: 0.2 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  // Scroll tracking for background parallax and morphs
  const { scrollY } = useScroll();
  
  // Parallax translation for the grid background lines
  const gridY = useTransform(scrollY, [0, 4000], [0, -200]);
  const gridRotate = useTransform(scrollY, [0, 4000], [0, -0.8]);

  // Morph values for the mouse glow orb based on scroll depth
  const glowOpacity = useTransform(scrollY, [0, 1000, 2500, 4000], [0.9, 0.75, 0.6, 0.8]);
  const glowScale = useTransform(scrollY, [0, 1500, 3000], [1, 1.25, 0.85]);

  // Ambient mouse track listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // High-performance 3D Cosmic Physics, Exploding Shards & Spark Collision Canvas Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Interactive tech stack bodies data (masses proportional to scale area)
    const techItems = [
      { label: "React", type: "sphere", color: "#00d8ff", baseRadius: 46 },
      { label: "TS", type: "sphere", color: "#3178c6", baseRadius: 40 },
      { label: "Python", type: "sphere", color: "#ffde57", baseRadius: 44 },
      { label: "SQL", type: "sphere", color: "#00758f", baseRadius: 42 },
      { label: "NextJS", type: "sphere", color: "#6366f1", baseRadius: 45 },
      { label: "AI", type: "sphere", color: "#a855f7", baseRadius: 38 },
      { label: "FastAPI", type: "keycap", color: "#10b981", baseRadius: 42 },
      { label: "WebSockets", type: "keycap", color: "#ec4899", baseRadius: 46 },
      { label: "Git", type: "keycap", color: "#f97316", baseRadius: 38 },
      { label: "Mongo", type: "keycap", color: "#22c55e", baseRadius: 43 },
      { label: "SRE", type: "keycap", color: "#06b6d4", baseRadius: 40 },
      { label: "Cyber", type: "keycap", color: "#ef4444", baseRadius: 42 },
    ];

    const bodies: PhysicsBody[] = [];
    const sparks: Spark[] = [];
    const stars: Star[] = [];

    // focalLength for 3D depth scaling
    const focalLength = 320;

    // A. Initialize Far Background deep space 3D stars
    const starCount = 130;
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: 200 + Math.random() * 800, // deep depth
        baseRadius: Math.random() * 0.9 + 0.3,
        alpha: Math.random() * 0.45 + 0.25,
      });
    }

    // B. Distribute tech bodies in a 3D volume, ensuring they don't clip at start
    techItems.forEach((item, idx) => {
      const angle = (idx / techItems.length) * Math.PI * 2;
      const radiusOffset = 250 + Math.random() * 150;
      
      bodies.push({
        x: width / 2 + Math.cos(angle) * radiusOffset,
        y: height / 2 + Math.sin(angle) * radiusOffset,
        z: 20 + Math.random() * 100, // Z depth range
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        vz: 0,
        baseRadius: item.baseRadius,
        label: item.label,
        type: item.type as "sphere" | "keycap",
        color: item.color,
        rotationZ: Math.random() * Math.PI * 2,
        spinZ: (Math.random() - 0.5) * 0.02,
      });
    });

    // C. Capture mouse velocity to spawn spark showers!
    const currentMouse = { x: -1000, y: -1000 };
    let lastMouse = { x: 0, y: 0, time: Date.now() };

    const handleCanvasMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      const dt = now - lastMouse.time;

      const dx = e.clientX - lastMouse.x;
      const dy = e.clientY - lastMouse.y;
      const speed = Math.sqrt(dx * dx + dy * dy);

      currentMouse.x = e.clientX;
      currentMouse.y = e.clientY;

      // Spawn colorful sparks if user moves mouse swiftly
      if (speed > 4 && dt > 0) {
        const sparkBurst = Math.min(3, Math.floor(speed / 7) + 1);
        const colors = ["#00d8ff", "#3178c6", "#ffde57", "#a855f7", "#ec4899", "#22c55e", "#ef4444", "#06b6d4"];

        for (let i = 0; i < sparkBurst; i++) {
          if (sparks.length < 90) { // Safety buffer cap
            sparks.push({
              x: e.clientX,
              y: e.clientY,
              // Burst shoots out slightly opposite to movement vector + randomize explosion!
              vx: -dx * 0.12 + (Math.random() - 0.5) * 3.2,
              vy: -dy * 0.12 + (Math.random() - 0.5) * 3.2 - 1.2,
              radius: Math.random() * 2.2 + 1.2,
              color: colors[Math.floor(Math.random() * colors.length)],
              alpha: 1.0,
              gravity: 0.04 + Math.random() * 0.05,
            });
          }
        }
      }

      lastMouse.x = e.clientX;
      lastMouse.y = e.clientY;
      lastMouse.time = now;
    };
    window.addEventListener("mousemove", handleCanvasMouseMove);

    // Track scroll velocity vertical drift parallax
    let lastScrollY = window.scrollY;
    let scrollSpeed = 0;
    
    const handleScrollVel = () => {
      const currentScrollY = window.scrollY;
      scrollSpeed = (currentScrollY - lastScrollY) * 0.2;
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScrollVel);

    // Dynamic screenspace projected coordinates references
    let lastProjected: Array<{ body: PhysicsBody; screenX: number; screenY: number; radius: number }> = [];

    // D. Click detection: Check if clicked on a projected 3D tech body
    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      // Scan all projected bodies for exact hit
      for (const item of lastProjected) {
        const dx = cx - item.screenX;
        const dy = cy - item.screenY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const touchRadius = item.body.type === "keycap" ? item.radius * 1.12 : item.radius;

        if (dist < touchRadius) {
          // 1. Spawns massive HIGH-GRAPHICS EXPLOSION spark shards!
          const colors = ["#00d8ff", "#3178c6", "#ffde57", "#a855f7", "#ec4899", "#22c55e", "#ef4444", "#06b6d4"];
          const sparkCount = 70; // Volumetric shards count

          for (let sIdx = 0; sIdx < sparkCount; sIdx++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = 2 + Math.random() * 8.5; // high-speed escape velocity
            
            sparks.push({
              x: item.screenX,
              y: item.screenY,
              vx: Math.cos(angle) * velocity,
              vy: Math.sin(angle) * velocity - 1.8, // eject upwards
              radius: Math.random() * 3.2 + 1.5,
              color: colors[Math.floor(Math.random() * colors.length)],
              alpha: 1.0,
              gravity: 0.05 + Math.random() * 0.06,
            });
          }

          // 2. Play physics displacement impulse (clicked item flies back elastically)
          item.body.vz += 80; // pushes back elastically into 3D space
          item.body.vx += (Math.random() - 0.5) * 6;
          item.body.vy += (Math.random() - 0.5) * 6;
          item.body.spinZ += (Math.random() - 0.5) * 0.15; // rotate fast!

          // 3. Callback to open React modal
          onSelectBody({
            label: item.body.label,
            color: item.body.color,
            type: item.body.type,
          });

          break; // break loop on first matched item
        }
      }
    };
    canvas.addEventListener("click", handleCanvasClick);

    // Rounded rectangle path helper for keycaps
    const drawRoundedRectPath = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      context.roundRect(x, y, w, h, r);
    };

    // Draw mechanical keycaps in 3D projection
    const drawKeycap3D = (
      context: CanvasRenderingContext2D,
      screenX: number,
      screenY: number,
      radius: number,
      isDark: boolean,
      body: PhysicsBody
    ) => {
      context.save();
      context.translate(screenX, screenY);
      context.rotate(body.rotationZ);

      const kw = radius * 1.65;
      const kh = radius * 1.65;
      const depth = radius * 0.32; // Side wall vertical extrusion

      // A. Volumetric bottom drop shadow ellipse
      const shadowGrad = context.createRadialGradient(
        0, kh * 0.45, radius * 0.1,
        0, kh * 0.45, radius * 1.15
      );
      shadowGrad.addColorStop(0, isDark ? "rgba(0, 0, 0, 0.42)" : "rgba(15, 23, 42, 0.18)");
      shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.beginPath();
      context.ellipse(0, kh * 0.45, kw * 0.9, kh * 0.28, 0, 0, Math.PI * 2);
      context.fillStyle = shadowGrad;
      context.fill();

      // B. 3D Keycap sides wall extrusion (bottom layer)
      context.fillStyle = isDark ? "rgba(30, 41, 59, 0.9)" : "rgba(203, 213, 225, 0.95)";
      context.beginPath();
      drawRoundedRectPath(context, -kw / 2, -kh / 2 + depth, kw, kh, radius * 0.3);
      context.fill();

      // Front dark shadow wall connection
      context.fillStyle = isDark ? "rgba(15, 23, 42, 0.95)" : "rgba(148, 163, 184, 0.95)";
      context.beginPath();
      context.rect(-kw / 2, -kh / 2, kw, depth);
      context.fill();

      // C. Keycap top surface (raised front face)
      const topGrad = context.createLinearGradient(-kw / 2, -kh / 2, kw / 2, kh / 2);
      if (isDark) {
        topGrad.addColorStop(0, "rgba(51, 65, 85, 0.96)");
        topGrad.addColorStop(1, "rgba(15, 23, 42, 0.96)");
      } else {
        topGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
        topGrad.addColorStop(1, "rgba(241, 245, 249, 0.98)");
      }

      context.fillStyle = topGrad;
      context.beginPath();
      drawRoundedRectPath(context, -kw / 2, -kh / 2, kw, kh, radius * 0.35);
      context.fill();

      // Top face outer crisp outline
      context.lineWidth = 1;
      context.strokeStyle = isDark ? "rgba(168, 85, 247, 0.3)" : "rgba(226, 232, 240, 1)";
      context.stroke();

      // Colored key cap brand bar
      context.fillStyle = body.color;
      context.beginPath();
      context.roundRect(-kw * 0.35, -kh * 0.38, kw * 0.7, kh * 0.08, radius * 0.05);
      context.fill();

      // D. Text label printing
      context.fillStyle = isDark ? "rgba(241, 245, 249, 0.95)" : "rgba(15, 23, 42, 0.95)";
      context.font = `bold ${Math.max(8, Math.floor(radius * 0.42))}px monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(body.label, 0, kh * 0.05);

      context.restore();
    };

    // Draw glossy 3D spheres
    const drawSphere3D = (
      context: CanvasRenderingContext2D,
      screenX: number,
      screenY: number,
      radius: number,
      isDark: boolean,
      body: PhysicsBody
    ) => {
      context.save();

      // A. Soft, volumetric backing shadow ellipse
      const shadowGrad = context.createRadialGradient(
        screenX, screenY + radius * 0.82, radius * 0.1,
        screenX, screenY + radius * 0.82, radius * 1.15
      );
      shadowGrad.addColorStop(0, isDark ? "rgba(0, 0, 0, 0.45)" : "rgba(15, 23, 42, 0.18)");
      shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.beginPath();
      context.ellipse(screenX, screenY + radius * 0.82, radius * 0.95, radius * 0.28, 0, 0, Math.PI * 2);
      context.fillStyle = shadowGrad;
      context.fill();

      // B. 3D volumetric radial sphere gradient
      const grad = context.createRadialGradient(
        screenX - radius * 0.32,
        screenY - radius * 0.32,
        radius * 0.05,
        screenX,
        screenY,
        radius
      );

      if (isDark) {
        // High-end glossy glassmorphic violet neon sphere
        grad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
        grad.addColorStop(0.12, body.color + "65");
        grad.addColorStop(0.68, "rgba(15, 23, 42, 0.85)");
        grad.addColorStop(1, "rgba(9, 13, 22, 0.98)");
      } else {
        // High-end shiny white ceramic sphere
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.2, "rgba(248, 250, 252, 0.98)");
        grad.addColorStop(0.72, "rgba(226, 232, 240, 0.88)");
        grad.addColorStop(1, "rgba(148, 163, 184, 0.45)");
      }

      context.beginPath();
      context.arc(screenX, screenY, radius, 0, Math.PI * 2);
      context.fillStyle = grad;
      context.fill();

      // Outer thin glowing trace line
      context.lineWidth = isDark ? 1.5 : 1;
      context.strokeStyle = isDark ? body.color + "45" : "rgba(99, 102, 241, 0.18)";
      context.stroke();

      // C. Render text label in rotating space
      context.save();
      context.translate(screenX, screenY);
      context.rotate(body.rotationZ);
      
      // Muted drop shadow for high readability
      context.fillStyle = isDark ? "rgba(9, 13, 22, 0.8)" : "rgba(255, 255, 255, 0.8)";
      context.font = `bold ${Math.max(8, Math.floor(radius * 0.42))}px monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(body.label, 1, 1);

      context.fillStyle = isDark ? "rgba(241, 245, 249, 0.95)" : "rgba(15, 23, 42, 0.95)";
      context.fillText(body.label, 0, 0);
      context.restore();

      context.restore();
    };

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      
      // Decay vertical scroll velocity
      scrollSpeed *= 0.92;

      // 1. Draw Far Background deep space 3D stars (Drift & Projection)
      stars.forEach((star) => {
        // Drag stars vertically by scroll parallax momentum
        star.y -= scrollSpeed * (focalLength / (focalLength + star.z)) * 0.5;

        // Project coordinate math
        const scale = focalLength / (focalLength + star.z);
        const sx = width / 2 + star.x * scale;
        const sy = height / 2 + star.y * scale;
        const size = star.baseRadius * scale;

        // Wrap stars infinitely for outer space warp feel
        if (sx < 0 || sx > width || sy < 0 || sy > height) {
          star.x = (Math.random() - 0.5) * width * 2;
          star.y = (Math.random() - 0.5) * height * 2;
          star.z = 800; // spawn far away
        }

        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? `rgba(255, 255, 255, ${star.alpha})` : `rgba(99, 102, 241, ${star.alpha * 0.55})`;
        ctx.fill();
      });

      // Decay bodies Z depth impulse (spring back to default plane)
      bodies.forEach((body) => {
        body.z += body.vz;
        body.vz *= 0.88;
        // elastically drift back to default plane of Z ~ 40 to 90
        const defaultZ = 45;
        body.z += (defaultZ - body.z) * 0.05;
      });

      // Project all rigid bodies into 2D screenspace coordinate maps
      const projected = bodies.map((body) => {
        // Drag particle vertical position by scroll speed parallax!
        body.y -= scrollSpeed * (focalLength / (focalLength + body.z)) * 1.5;

        // Apply constant float drift
        body.x += body.vx;
        body.y += body.vy;

        // Slow friction
        body.vx *= 0.985;
        body.vy *= 0.985;

        // Rotation spin tumbles
        body.rotationZ += body.spinZ;
        body.spinZ *= 0.98;

        const scale = focalLength / (focalLength + body.z);
        const screenX = width / 2 + (body.x - width / 2) * scale;
        const screenY = height / 2 + (body.y - height / 2) * scale;
        const radius = body.baseRadius * scale;

        return { body, screenX, screenY, radius, scale };
      });

      // Save references globally to handle clicks and hover states
      lastProjected = projected;

      // 2. Resolve Viewport Screen Boundary Bounces
      projected.forEach(({ body, screenX, screenY, radius, scale }) => {
        const minX = radius + 20;
        const maxX = width - radius - 20;
        const minY = radius + 20;
        const maxY = height - radius - 20;

        if (screenX < minX) {
          body.x = width / 2 + (minX - width / 2) / scale;
          body.vx = -body.vx * 0.85;
          body.spinZ += (Math.random() - 0.5) * 0.02;
        } else if (screenX > maxX) {
          body.x = width / 2 + (maxX - width / 2) / scale;
          body.vx = -body.vx * 0.85;
          body.spinZ += (Math.random() - 0.5) * 0.02;
        }

        if (screenY < minY) {
          body.y = height / 2 + (minY - height / 2) / scale;
          body.vy = -body.vy * 0.85;
          body.spinZ += (Math.random() - 0.5) * 0.02;
        } else if (screenY > maxY) {
          body.y = height / 2 + (maxY - height / 2) / scale;
          body.vy = -body.vy * 0.85;
          body.spinZ += (Math.random() - 0.5) * 0.02;
        }
      });

      // 3. Resolve Interactive Mouse spring fields (repulsion)
      let isCursorHoveringBody = false;
      projected.forEach(({ body, screenX, screenY, scale }) => {
        const dx = screenX - currentMouse.x;
        const dy = screenY - currentMouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influenceRadius = 180; // Repulsion reach
        const touchRadius = body.type === "keycap" ? body.baseRadius * scale * 1.12 : body.baseRadius * scale;

        // Check if cursor is directly hovering over this body
        if (dist < touchRadius) {
          isCursorHoveringBody = true;
        }

        if (dist < influenceRadius && dist > 0) {
          // Force is elastically inversely proportional to cursor distance
          const force = (1 - dist / influenceRadius) * 0.65;
          const angle = Math.atan2(dy, dx);
          
          body.vx += Math.cos(angle) * force * (1 / scale);
          body.vy += Math.sin(angle) * force * (1 / scale);

          // Add a dynamic tumbling motion
          body.spinZ += (Math.random() - 0.5) * 0.03;
        }
      });

      // Dynamic pointer-events switch logic!
      // If hovering over a body, let canvas capture clicks. Else, let clicks slide to cards!
      if (isCursorHoveringBody) {
        canvas.style.pointerEvents = "auto";
        canvas.style.cursor = "pointer";
      } else {
        canvas.style.pointerEvents = "none";
        canvas.style.cursor = "default";
      }

      // 4. Resolve Rigid-Body Elastic Collisions (between pairs of particles)
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];

          const dx = p1.screenX - p2.screenX;
          const dy = p1.screenY - p2.screenY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = p1.radius + p2.radius;

          if (dist < minDist && dist > 0) {
            // Overlap depth
            const overlap = minDist - dist;
            const nx = dx / dist; // Collision normal unit vector
            const ny = dy / dist;

            // Separate overlapping elements in 3D world coordinates
            const separation = overlap * 0.52;
            p1.body.x += (nx * separation) / p1.scale;
            p1.body.y += (ny * separation) / p1.scale;
            p2.body.x -= (nx * separation) / p2.scale;
            p2.body.y -= (ny * separation) / p2.scale;

            // Conservations of Linear Momentum
            const m1 = p1.body.baseRadius * p1.body.baseRadius;
            const m2 = p2.body.baseRadius * p2.body.baseRadius;

            // Relative velocity vector
            const rvx = p1.body.vx - p2.body.vx;
            const rvy = p1.body.vy - p2.body.vy;

            // Relative velocity along collision normal
            const velAlongNormal = rvx * nx + rvy * ny;

            // Resolve only if particles are moving toward each other
            if (velAlongNormal < 0) {
              const restitution = 0.85; // highly bouncy
              const impulseScalar = -(1 + restitution) * velAlongNormal / (1 / m1 + 1 / m2);

              // Apply impulse forces to coordinate velocities
              p1.body.vx += (impulseScalar * nx) / m1;
              p1.body.vy += (impulseScalar * ny) / m1;
              p2.body.vx -= (impulseScalar * nx) / m2;
              p2.body.vy -= (impulseScalar * ny) / m2;

              // Collision friction creates spin
              p1.body.spinZ += (Math.random() - 0.5) * 0.02;
              p2.body.spinZ += (Math.random() - 0.5) * 0.02;
            }
          }
        }
      }

      // Sort by depth Z to draw background elements first (Painter's Algorithm)
      projected.sort((a, b) => b.body.z - a.body.z);

      // 5. Render all 3D bodies (spheres and keycaps)
      projected.forEach(({ body, screenX, screenY, radius }) => {
        if (body.type === "keycap") {
          drawKeycap3D(ctx, screenX, screenY, radius, isDark, body);
        } else {
          drawSphere3D(ctx, screenX, screenY, radius, isDark, body);
        }
      });

      // 6. Update, Collide & Render Particle Spark Shower!
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];

        // Apply friction gravity
        s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.012; // slow fadeout

        // If dead, prune
        if (s.alpha <= 0 || s.x < 0 || s.x > width || s.y < 0 || s.y > height) {
          sparks.splice(i, 1);
          continue;
        }

        // A. Collide sparks with all projected 3D bodies!
        projected.forEach(({ screenX, screenY, radius, body }) => {
          const sDx = s.x - screenX;
          const sDy = s.y - screenY;
          const sDist = Math.sqrt(sDx * sDx + sDy * sDy);
          const collisionBorder = body.type === "keycap" ? radius * 1.15 : radius;

          if (sDist < collisionBorder && sDist > 0) {
            // Collision normal unit vector
            const snx = sDx / sDist;
            const sny = sDy / sDist;

            // Separate spark from body surface
            s.x = screenX + snx * (collisionBorder + 1.5);
            s.y = screenY + sny * (collisionBorder + 1.5);

            // Reflect spark velocity: v_reflected = v - 2 * (v . n) * n with bounciness
            const sDot = s.vx * snx + s.vy * sny;
            const bounceK = 1.32;
            s.vx = (s.vx - 2 * sDot * snx) * bounceK;
            s.vy = (s.vy - 2 * sDot * sny) * bounceK;

            // Add subtle random scatter spread
            s.vx += (Math.random() - 0.5) * 0.8;
            s.vy += (Math.random() - 0.5) * 0.8;
          }
        });

        // B. Render Glowing Neon Spark
        ctx.save();
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.fillStyle = s.color + Math.floor(s.alpha * 255).toString(16).padStart(2, "0");
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * Math.max(0.2, s.alpha), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up events on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleCanvasMouseMove);
      canvas.removeEventListener("click", handleCanvasClick);
      window.removeEventListener("scroll", handleScrollVel);
    };
  }, [onSelectBody]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      
      {/* 3D High-performance Physics Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full -z-20 pointer-events-none" />

      {/* Dynamic Cursor Spotlight Blur (Scroll Morphing) */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          scale: glowScale,
          opacity: glowOpacity,
        }}
        className="absolute w-[550px] h-[550px] rounded-full bg-gradient-to-r from-primary-500/8 via-primary-600/6 to-accent-500/8 dark:from-primary-500/4 dark:via-primary-600/3 dark:to-accent-500/4 blur-[110px] mix-blend-screen dark:mix-blend-normal transition-opacity duration-300"
      />

      {/* Floating Background Gradient Orbs */}
      <motion.div
        animate={{
          y: [0, -60, 0],
          x: [0, 40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[15%] left-[-10%] w-[450px] h-[450px] rounded-full bg-primary-400/5 dark:bg-primary-500/3 blur-[110px] pointer-events-none"
      />
      
      <motion.div
        animate={{
          y: [0, 80, 0],
          x: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[15%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent-400/5 dark:bg-accent-500/3 blur-[120px] pointer-events-none"
      />
      
      {/* Interactive Global Mesh Grid (Scroll Parallax Slide & Subtle Rotate) */}
      <motion.div 
        style={{ 
          y: gridY,
          rotate: gridRotate,
        }}
        className="absolute inset-[-10%] bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0" 
      />
      
    </div>
  );
}
