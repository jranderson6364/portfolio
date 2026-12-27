// Every entry on the site lives here. index.html and app.js only draw it.
// To record a milestone, edit ONE entry: add a line to `milestones` and fix `status`. See AGENTS.md.
// This file is public once the site is published: no private notes, no names, no guesses.
window.PORTFOLIO = {
  areas: [
    { id: "frc", name: "FRC 5531", line: "High school robotics, 2023 to 2026" },
    { id: "skyrunners", name: "Skyrunners", line: "Stanford's student UAV team, now" },
    { id: "dronehacks", name: "DroneHacks", line: "A 48-hour drone hackathon at Stanford" },
    { id: "projects", name: "Other projects", line: "Personal software" }
  ],

  entries: [
    {
      id: "frc-5531-2026", area: "frc", layout: "deep",
      title: "A robot that aims while it drives",
      tile: { src: "media/frc-tile.jpg", alt: "Team 5531's robot shooting yellow foam balls into a practice goal", text: "Robot software: a turret that stays on target while the robot moves." },
      opener: { video: "media/frc-troy-practice-field.mp4", poster: "media/frc-troy-poster.jpg", caption: "Practice field at our first event. The robot fires while driving." },
      status: "Finished",
      dates: "Software Lead, Sept 2023 to May 2026",
      problem: "In the 2026 FIRST Robotics Competition game, robots shoot foam balls into a raised goal. Stopping to aim costs time. Shooting on the move means every ball also carries the robot's own speed, and our turret had a 49° arc it could not reach.",
      role: [
        "Wrote the robot's control software in Java: 38 of the season's 46 commits, 10 subsystems, a 100 Hz control loop.",
        "Designed the aiming, camera localization, autonomous routines and driver tools.",
        "Taught newer members to program the robot, then handed the code over when I graduated."
      ],
      roleNote: "A 20-person team built the robot. The code uses WPILib, CTRE's generated swerve drivetrain and the YAMS mechanism library. From mid-March I used Claude Code for parts of the work.",
      facts: [
        { value: "Autonomous Award", label: "team award, FIRST in Michigan Troy #2, April 2026" },
        { value: "12 of 43, 9 of 40", label: "qualification rank at our two events; alliance captain at both" },
        { value: "17-11-1", label: "official 2026 match record" }
      ],
      media: [
        { video: "media/frc-shooting-on-the-move.mp4", poster: "media/frc-move-poster.jpg", tall: true, caption: "Testing at school, March 2026. The robot drives while the turret keeps shooting." },
        { video: "media/frc-turret-holds-while-spinning.mp4", poster: "media/frc-spin-poster.jpg", tall: true, caption: "Turret test. The robot spins underneath while the turret holds its aim." },
        { diagram: "deadzone", caption: "The turret from above. When the goal falls in the dead zone, the turret holds near its limit and the drivetrain turns the robot to bring the goal back in range. It has a known bug: it always turns the same way, even when the other way is shorter." }
      ],
      pointsTitle: "Three more problems I solved",
      points: [
        { title: "Shooting while driving", text: "The code predicts where the turret will be when the ball lands and aims from there. Flywheel speed and hood angle change with the robot's speed toward or away from the goal." },
        { title: "Knowing where the robot is", text: "Between our two events I rebuilt localization around two cameras reading AprilTags. One rides on the turret, so its position is recalculated every loop. Each reading must pass seven checks before it is used." },
        { title: "One-button driving", text: "One press picks one of eight targets, plans a path there on the fly, and switches the robot to shooting or passing when it arrives." }
      ],
      links: [
        { text: "Read the full write-up, with code", url: "https://jranderson6364.github.io/frc-2026-portfolio/", main: true },
        { text: "Official match results", url: "https://frc-events.firstinspires.org/2026/team/5531" }
      ],
      milestones: [
        { date: "2026-04-04", text: "Won the Autonomous Award at our second event, running the rebuilt two-camera localization." },
        { date: "2026-03-29", text: "First event: ranked 12 of 43 and captained a playoff alliance." }
      ]
    },

    {
      id: "skyrunners-tilt-pod", area: "skyrunners", layout: "deep",
      title: "A motor pod that tilts from hover to cruise",
      tile: { src: "media/sky-direct-hover.jpg", alt: "CAD render of the tilt pod with its motor pointing up", text: "Tilt mechanism for an aircraft that takes off vertically, then flies like a plane.", contain: true },
      opener: { poses: [{ name: "Hover", src: "media/sky-direct-hover.jpg", alt: "CAD render of the tilt pod with its motor pointing up" }, { name: "Cruise", src: "media/sky-direct-cruise.jpg", alt: "The same pod with its motor tilted forward" }], caption: "CAD render, propeller hidden." },
      status: "Design in progress. Nothing built, tested or flown yet",
      dates: "Tilt mechanism, Dec 2026 to now",
      problem: "The team is designing an aircraft that lifts off like a multirotor and cruises like a plane. To switch, its two front motors must rotate about 90° in flight. The pod that does this has to resist the force of a large spinning propeller, stay slim, and add as little weight as possible.",
      role: [
        "The tilt mechanism is my part of the aircraft, shared with two teammates. This pod is my proposal for it.",
        "Compared seven ways to drive the tilt, then designed a geared version. When the propeller got smaller, I redesigned it so one servo turns the motor directly, with no gears.",
        "Took it to detailed CAD, a load analysis, and a mount that lets the pod come off the wing."
      ],
      roleNote: "The team has not adopted this design; the aircraft's layout and motor are still open.",
      facts: [
        { value: "-8° to +90°", label: "tilt range, with hard stops just past each end (CAD)" },
        { value: "288 g", label: "per pod, down from 382 g for the geared version (calculated)" },
        { value: "34 cm²", label: "front area in cruise, down from 99 cm² for my first version (calculated)" }
      ],
      media: [
        { src: "media/sky-direct-exploded.jpg", alt: "Exploded view of the tilt pod with labelled parts", caption: "Exploded view: the servo turns the motor directly through a hub." },
        { src: "media/sky-direct-stress.jpg", alt: "Stress map of the pod's frame and tilting arms", caption: "Simulated stress, worst of 48 flight load cases at every point, at 1.5x load." },
        { src: "media/sky-on-wing.jpg", wide: true, alt: "Earlier geared tilt pod on its boom under a section of wing", caption: "The earlier geared pod on its removable wing mount. The wing is a stand-in shape." }
      ],
      pointsTitle: "What the numbers say so far",
      points: [
        { title: "Holds on paper", text: "The metal plates have 3.8x margin before they bend, on top of a 1.5x load factor. The 3D-printed boom socket has 1.6x." },
        { title: "Tight", text: "By its maker's figures, the servo has 1.8x the peak torque it needs if the aircraft's roll rate and motor speed are limited. For holding against a steady wind it has only 1.17x, so the servo gets tested first, on its own." },
        { title: "Not proven", text: "The glued wing mounts fall short in a calculated hard landing, a servo stalled against a hard stop would overload a hinge bearing, and vibration near hover speed is an open risk. Bench tests decide before any flight." }
      ],
      links: [],
      milestones: [
        { date: "2026-12-27", text: "Drew a simpler bench prototype from laser-cut, hand-drilled and 3D-printed parts." },
        { date: "2026-12-26", text: "Settled on the direct-drive pod and strengthened its plates after a stress check. Still on paper." },
        { date: "2026-12-23", text: "Detailed CAD, finite element load analysis and a second wing mount finished on paper." },
        { date: "2026-12-20", text: "First concept and servo torque calculation." }
      ],
      next: "Test the servo on its own, then build a bench prototype early in the first quarter of 2027."
    },

    {
      id: "dronehacks-2026", area: "dronehacks", layout: "deep",
      title: "A flight course for drones without GPS",
      tile: { diagram: "course", text: "Designed the indoor course for a 48-hour autonomous drone hackathon." },
      opener: { diagram: "course", play: "Fly the course", caption: "Drawn from the layout published to teams. Small changes were made at the event." },
      status: "Planning the next event",
      dates: "Event organizer and flight operations staff, Sept 2026 to present",
      problem: "Horizons DroneHacks gave 100 students from 28 universities 48 hours to program identical drones to fly with no GPS and no pilot. They needed an indoor course to test and compete on, inside a safety net.",
      role: [
        "Designed the flight course and set up its three cameras.",
        "Set up power for about 30 tables, with strips and cords taped down to meet safety rules.",
        "Worked the flight line: kept it clear, ran arming and shut-off for test flights, and flew some myself.",
        "Helped teams assemble drones. On site for more than 36 hours."
      ],
      roleNote: "Run by Stanford UAV and Stanford Student Robotics. The course's 13 wooden walls were built by the organizing team, me included. Other organizers led safety and logistics.",
      facts: [
        { value: "20 × 20 ft", label: "course inside a net 10 ft tall, with 68-inch walls" },
        { value: "5 checkpoints", label: "from launch to landing, in the published layout" },
        { value: "200+ flights", label: "test flights over the weekend, as reported by the organizers" }
      ],
      pointsTitle: "What a drone has to do",
      points: [
        { title: "Follow, then find", text: "A line on the floor marks the way through the maze. It stops at Gate A, and from there the drone has to work out the route itself." },
        { title: "Fly blind", text: "The only way past the central barrier is a tunnel that is dark inside, which is hard on a drone that navigates by camera." },
        { title: "Choose a way in", text: "The landing area has two entrances: an open gate, or a window cut in a slanted wall. The window was worth extra points." }
      ],
      media: [
        { src: "media/dh-course.jpg", alt: "Finished indoor drone course behind netting, with printed walls and a round tunnel", caption: "The course during the event, Nov 8. The round opening is the tunnel." },
        { src: "media/dh-net-setup.jpg", alt: "Drone net and course walls going up in a hall", caption: "Net and walls going up on setup day, Nov 6." },
        { src: "media/dh-transmitter.jpg", alt: "Hand holding a lit drone transmitter beside the flight net", caption: "On the flight line, just after 2 AM on Nov 8." }
      ],
      links: [
        { text: "Stanford Daily article", url: "https://stanforddaily.com/2026/11/19/stanford-automated-drone-hackathon/", main: true },
        { text: "Dronecode recap", url: "https://dronecode.org/stanford-robotics-drone-hackathon-event-recap/" },
        { text: "Event site", url: "https://dronehacks.groups.stanford.edu/" }
      ],
      milestones: [
        { date: "2026-11-08", text: "The first event ran Nov 6 to 8 at Stanford." }
      ],
      next: "Another DroneHacks, now in planning."
    },

    {
      id: "driftbar", area: "projects", layout: "card",
      title: "Driftbar",
      status: "Running on my PC",
      dates: "Nov 2026 to now",
      problem: "The Windows taskbar shows apps, but not the things I check all day.",
      did: "A floating dock that replaces it and adds my next event, top task and music. I designed it, wrote the specs and tested each milestone. AI coding agents wrote most of the code.",
      result: "Idles at 0.14% of one core and 132 MB. About 490 automated tests.",
      tools: "Rust, Tauri, Svelte, Win32",
      media: [{ src: "media/driftbar.png", alt: "Driftbar dock with event and task cards", caption: "Placeholder data" }],
      links: [{ text: "Code", url: "https://github.com/jranderson6364/driftbar" }],
      milestones: [{ date: "2026-11-17", text: "Replaced the taskbar on both of my monitors." }]
    },
    {
      id: "sage", area: "projects", layout: "card",
      title: "Sage",
      status: "Live",
      dates: "July 2026",
      problem: "Movie sites sort by genre. I wanted to browse by how a film feels.",
      did: "A 3D map of about 5,000 films that doubles as a recommender. I hand-scored 279 films to train its three axes and held out 104 more to test them.",
      result: "Learned axes beat my hand-tuned ones on all three, for example 0.88 against 0.81 rank correlation on tension.",
      tools: "Python, scikit-learn, three.js",
      media: [{ src: "media/sage.jpg", alt: "Sage's 3D cloud of films coloured by mood", caption: "Each dot is a film" }],
      links: [{ text: "Open the live map", url: "https://jranderson6364.github.io/sage/" }, { text: "Code", url: "https://github.com/jranderson6364/sage" }],
      milestones: [{ date: "2026-07-27", text: "Shipped the public version." }]
    },
    {
      id: "pokemon-tcg-agent", area: "projects", layout: "card",
      title: "Pokémon card game agent",
      status: "Competition over, did not place",
      dates: "June to Oct 2026",
      problem: "A Kaggle contest to build an AI that plays the Pokémon Trading Card Game.",
      did: "A rule-based agent, plus a test rig that only let a change ship if it won significantly more games.",
      result: "Found that my offline scores had no link to live results (R² = 0.004), so I stopped trusting them and chose by real play.",
      tools: "Python, statistics",
      media: [{ src: "media/ptcg-calibration.jpg", alt: "Scatter plot with a flat trend line: offline strength does not predict ladder score", caption: "Offline strength against live score" }],
      links: [{ text: "Code", url: "https://github.com/jranderson6364/PkmnTCGAI" }],
      milestones: [{ date: "2026-10-29", text: "Competition closed. Version 28 was my final entry." }]
    },
    {
      id: "sf-shot-planner", area: "projects", layout: "card",
      title: "SF Shot Planner",
      status: "Working locally, not deployed",
      dates: "Nov 2026",
      problem: "Scouting a film shot in San Francisco means guessing the lens and the light.",
      did: "A planner on a 3D model of the city: pick a real lens, scrub the sun through the day, block a camera move and save a storyboard. Built with AI coding agents.",
      result: "All six planned phases work on my machine.",
      tools: "TypeScript, React, Cesium",
      media: [{ src: "media/sf-shot-planner.jpg", alt: "SF Shot Planner framing the Golden Gate Bridge at sunset", caption: "Golden Gate at 35 mm, June sunset" }],
      links: [],
      milestones: [{ date: "2026-11-19", text: "Finished the first version and a round of fixes." }]
    },

    {
      id: "anchor", area: "projects", layout: "row",
      title: "Anchor",
      status: "In use, still building",
      problem: "Tap an NFC tag and my iPhone and PC both go into focus mode. Works on my own devices.",
      milestones: [{ date: "2026-12-05", text: "The phone now follows the PC's focus schedule." }]
    },
    {
      id: "aiphoto", area: "projects", layout: "row",
      title: "AIPhoto",
      status: "Early, not yet proven on the camera",
      problem: "An assistant that sets a Sony a6300's exposure and coaches lighting and pose.",
      milestones: [{ date: "2026-11-19", text: "Runs against a simulated camera. The USB test on the real one is next." }]
    },
    {
      id: "penquire", area: "projects", layout: "row",
      title: "Penquire",
      status: "Prototype on my iPad",
      problem: "A tutor for handwritten STEM work that helps you get unstuck, then checks you can do the next one alone.",
      milestones: [{ date: "2026-11-19", text: "New goal: use it on my own problem sets." }]
    }
  ]
};
