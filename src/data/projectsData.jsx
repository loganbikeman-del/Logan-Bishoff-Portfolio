export const projectsData = [
  {
    slug: "crane-project",
    title: "Crane Project",
    summary:
      "Designed and prototyped a crane capable of lifting up to 1.75 kg efficiently.",
    coverImage: "/projects/Crane349 - 9_21 AM.JPEG",
    tags: ["CAD", "Rapid Prototyping", "Mechatronics", "Applied Physics"],
    overview:
      "A comprehensive mechanical engineering project focused on structural optimization, gear ratio selection, and motor sizing to maximize lift capacity while keeping total weight minimal.",
    images: [
      {
        url: "/projects/Crane349 - 9_21 AM.JPEG",
        caption: "Main Crane Assembly & Testing Setup",
        description:
          "The complete physical prototype setup mounted to the testing rig. Structural components were lightweighted using FEA load simulation data to optimize the strength-to-weight ratio during high-torque lifting operations.",
        pdfUrl: "/projects/Crane Project Report.pdf",
        pdfLabel: "Crane Project Report",
      },
      {
        url: "/projects/Crane_assembly.png",
        caption: "3D CAD SolidWorks Model",
        description:
          "Detailed OnShape CAD model showing the gear reduction mechanism, motor placement, and frame joints. Tolerances were carefully calculated to ensure smooth meshing of 3D-printed gears.",
      },
      {
        urls: [
          "/projects/Screenshot 2026-08-17 212224.png",
          "/projects/Screenshot 2026-08-17 212235.png",
        ],
        caption: "FEA Stress Analysis",
        description:
          "Finite element analysis results highlighting high-stress regions along the main boom arm and counterweight under the maximum 1.75 kg payload condition, validating the structural performance of the crane assembly.",
      },
    ],
    specifications: [
      { label: "Max Lifting Capacity", value: "1.75 kg" },
      { label: "Fabrication Methods", value: "3D Printing & Machining" },
      { label: "Software Used", value: "SolidWorks, OnShape, & Arduino" },
    ],
  },
  {
    slug: "flying-bike",
    title: "Flying Bike",
    summary:
      "Engineered CAD models and structural calculations for a flying bicycle assembly.",
    coverImage: "/projects/Bike_Assembly.jpg",
    tags: ["CAD", "Rapid Prototyping", "Mechatronics", "Applied Physics"],
    overview:
      "Conceptual engineering design and aerodynamic assembly modeling for a human-powered flying bicycle concept utilizing lightweight frame geometry and custom drive mechanics.",
    images: [
      {
        url: "/projects/Bike_assembly_exploded.png",
        caption: "Exploded View of Assembly",
        description:
          "Overall CAD assembly layout showing the integrated frame geometry, drive linkage, and mounting points for propulsion elements designed to balance structural stiffness and weight.",
      },
      {
        url: "/projects/Propeller.png",
        caption: "Propeller",
        description:
          "One of my favorite components to design was the propeller. I created it in SolidWorks by first modeling an airfoil profile and placing it on multiple planes positioned at varying distances from the center. Each airfoil was then rotated slightly to create the desired blade twist and aerodynamic shape. After completing a single blade, I used the mirror feature to replicate it around the central hub, creating the final three-blade propeller design.",
      },
      {
        url: "/projects/Bike_seat.png",
        caption: "Bike Seat",
        description:
          "Another one of the components I designed was a bike seat created in SolidWorks. I began by sketching multiple cross-sections of the seat and then used the loft feature to connect the profiles and generate the final 3D model. This process allowed me to accurately create the seat's complex geometry.",
      },
      {
        urls: [
          "/projects/Rear_sprokect.png",
          "/projects/Chain_1.png",
          "/projects/Chain_2.png",
        ],
        caption: "Chain System",
        description:
          "I played a key role in developing the chain drive system, which involved designing both the individual chain components and the rear sprocket in SolidWorks. This required careful consideration of component geometry, alignment, and power transmission to ensure the system operated efficiently and reliably within the overall design.",
      },
    ],
    specifications: [
      { label: "Design Target", value: "Aerodynamic Frame Stability" },
      { label: "Primary Tools", value: "SolidWorks & Tolerance Analysis" },
    ],
  },
  {
    slug: "drone-optimization",
    title: "Drone Frame Optimization",
    summary:
      "Minimized the mass of a Nylon 101 drone frame by 66.5% using Pareto Works topology optimization and SolidWorks Design Study FEA.",
    coverImage: "/projects/Final_design.png",
    tags: ["CAD", "FEA", "Topology Optimization", "SolidWorks"],
    overview:
      "Minimized the mass of a baseline 730.89 g Nylon 101 drone frame across two flight load cases: a 500 N uniform hover load at each mounting pad (Load 1) and a 400 N / 100 N asymmetric tilt load (Load 2). Both load cases required a minimum factor of safety of 4 (max von Mises stress under 15 MPa) and maximum displacement under 3 mm. Using Pareto Works for topology optimization followed by parametric refinement in a SolidWorks Design Study, the final frame achieved a 244.50 g mass while satisfying every structural constraint.",
    images: [
      {
        url: "/projects/Final_design.png",
        caption: "Final Optimized Drone Frame",
        description:
          "The finalized 244.50 g Nylon 101 airframe refined using a continuous-range SolidWorks Design Study. Interior frame curvature (defined by depth and length construction lines) and rotor-mount cutouts (defined by tip radius and cutout length) were parameterized as global variables and fully constrained to prevent rebuild failures during optimization, reducing total mass by 66.5% from the original 730.89 g baseline.",
        pdfUrl: "/projects/DroneProjectReportTemplate.pdf",
        pdfLabel: "Drone Optimization Final Report",
      },
      {
        url: "/projects/Initial_drone_stress.png",
        caption: "Initial Baseline Frame FEA Stress Analysis",
        description:
          "Static von Mises stress simulation of the 730.89 g baseline drone frame. Under Load 1 (500 N hover) and Load 2 (400 N / 100 N asymmetric tilt), peak stresses reached only 9.143 MPa and 9.918 MPa with displacements of 0.979 mm and 1.35 mm - well below the 60 MPa yield strength of Nylon 101, revealing significant opportunity for weight reduction.",
      },
      {
        url: "/projects/Drone_topology_results.png",
        caption: "Pareto Works Topology Optimization",
        description:
          "Topology optimization generated in Pareto Works, chosen over native SolidWorks topology tools for faster solve times and more streamlined load paths. Balancing mesh resolution against ~30-minute compute times produced a clear structural blueprint for recreating the interior curvature and rotor-mount cutouts in parametric CAD.",
      },
      {
        url: "/projects/Final_design_stress.png",
        caption: "Final Design FEA Stress Validation",
        description:
          "Final stress validation confirming compliance across both loading scenarios. While our initial parametric draft (198.02 g) exceeded design limits at 21.03 MPa and 4.278 mm (Load 1), iterative SolidWorks Design Study refinement converged on the 244.50 g final geometry - bringing max von Mises stress down to 14.26 MPa (Load 1) and 12.23 MPa (Load 2), with max URES displacements of 2.835 mm and 2.697 mm.",
      },
    ],
    comparisonTable: {
      title: "Optimization Results: Initial vs. Final Parametric Design",
      headers: ["Metric", "Initial Design", "Final Design"],
      rows: [
        ["Mass (grams)", "198.02", "244.50"],
        ["Max Von Mises Stress, Load 1 (MPa)", "21.03", "14.26"],
        ["Max URES, Load 1 (mm)", "4.278", "2.835"],
        ["Max Von Mises Stress, Load 2 (MPa)", "16.44", "12.23"],
        ["Max URES, Load 2 (mm)", "3.879", "2.697"],
      ],
    },
    specifications: [
      { label: "Material", value: "Nylon 101 (60 MPa Yield Strength)" },
      { label: "Total Mass Reduction", value: "730.89 g to 244.50 g (66.5%)" },
      { label: "Design Constraints", value: "FoS >= 4 (< 15 MPa), Max URES < 3 mm" },
      { label: "Loading Cases", value: "500 N Hover (Load 1) & 400 N / 100 N Tilt (Load 2)" },
      { label: "Software Used", value: "Pareto Works & SolidWorks (FEA & Design Study)" },
    ],
  },
];