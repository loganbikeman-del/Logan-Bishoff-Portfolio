export const projectsData = [
  {
    slug: "crane-project",
    title: "Crane Project",
    summary: "Designed and prototyped a crane capable of lifting up to 1.75 kg efficiently.",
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
        pdfLabel: "Crane Project Report"
      },
      {
        url: "/projects/Crane_assembly.png",
        caption: "3D CAD SolidWorks Model",
        description:
          "Detailed OnShape CAD model showing the gear reduction mechanism, motor placement, and frame joints. Tolerances were carefully calculated to ensure smooth meshing of 3D-printed gears."
      },
      {
        // CHANGED HERE: Use 'urls' (array) instead of 'url' (string)
        // Also corrected the file paths to use forward slashes and drop the "public/" prefix
        urls: [
          "/projects/Screenshot 2026-08-17 212224.png",
          "/projects/Screenshot 2026-08-17 212235.png"
        ],
        caption: "FEA Stress Analysis",
        description:
          "Finite element analysis results highlighting high-stress regions along the main boom arm and counterweight under the maximum 1.75 kg payload condition, validating the structural performance of the crane assembly."
      }
    ],
    specifications: [
      { label: "Max Lifting Capacity", value: "1.75 kg" },
      { label: "Fabrication Methods", value: "3D Printing & Machining" },
      { label: "Software Used", value: "SolidWorks, OnShape, & Arduino" }
    ]
  },
  {
    slug: "flying-bike",
    title: "Flying Bike",
    summary: "Engineered CAD models and structural calculations for a flying bicycle assembly.",
    coverImage: "/projects/Bike_Assembly.jpg",
    tags: ["CAD", "Rapid Prototyping", "Mechatronics", "Applied Physics"],
    overview:
      "Conceptual engineering design and aerodynamic assembly modeling for a human-powered flying bicycle concept utilizing lightweight frame geometry and custom drive mechanics.",
    images: [
      {
        url: "/projects/Bike_assembly_exploded.png",
        caption: "Exploded View of Assembly",
        description:
          "Overall CAD assembly layout showing the integrated frame geometry, drive linkage, and mounting points for propulsion elements designed to balance structural stiffness and weight."
      },
      {
        url: "/projects/Propeller.png",
        caption: "Propeller",
        description:
          "One of my favorite components to design was the propeller. I created it in SolidWorks by first modeling an airfoil profile and placing it on multiple planes positioned at varying distances from the center. Each airfoil was then rotated slightly to create the desired blade twist and aerodynamic shape. After completing a single blade, I used the mirror feature to replicate it around the central hub, creating the final three-blade propeller design."
      },
      {
        url: "/projects/Bike_seat.png",
        caption: "Bike Seat",
        description:
          "Another one of the components I designed was a bike seat created in SolidWorks. I began by sketching multiple cross-sections of the seat and then used the loft feature to connect the profiles and generate the final 3D model. This process allowed me to accurately create the seat's complex geometry."
      },
      {
        urls: [
          "/projects/Rear_sprokect.png",
          "/projects/Chain_1.png",
          "/projects/Chain_2.png"
        ],
        caption: "Chain System",
        description:
          "I played a key role in developing the chain drive system, which involved designing both the individual chain components and the rear sprocket in SolidWorks. This required careful consideration of component geometry, alignment, and power transmission to ensure the system operated efficiently and reliably within the overall design."
      }
    ],
    specifications: [
      { label: "Design Target", value: "Aerodynamic Frame Stability" },
      { label: "Primary Tools", value: "SolidWorks & Tolerance Analysis" }
    ]
  }
];