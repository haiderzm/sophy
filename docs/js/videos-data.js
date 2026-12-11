// One entry per row. Add main: "real", "t2v" or "gt" to show a row on the main page.
const VIDEO_DATA = [
 {
  "set": "physiq",
  "title": "Ball rolls out of a pipe (case 0012, right view)",
  "prompt": "A light-colored wooden coffee table with a few small objects on it including a tennis ball and a smaller red ball. An orange ball rolls out of a black pipe that is sitting on the table towards the right side.",
  "videos": [
   [
    "Ground truth",
    "assets/videos/physics_iq/case0012_all/0_gt.mp4"
   ],
   [
    "Pre-trained",
    "assets/videos/physics_iq/case0012_all/1_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/physics_iq/case0012_all/2_flowonly_3500.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/physics_iq/case0012_all/3_videomae_3250.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/physics_iq/case0012_all/4_vjepa_5250.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/physics_iq/case0012_all/5_ours_runA_5750.mp4"
   ]
  ],
  "main": "gt"
 },
 {
  "set": "physiq",
  "title": "Ball rolls off the table (case 0023, center view)",
  "prompt": "A light wood coffee table in the foreground with a black pipe on the end of the table. A grey tennis ball rolls out of the pipe towards the right and onto the table.",
  "videos": [
   [
    "Ground truth",
    "assets/videos/physics_iq/case0023_all/0_gt.mp4"
   ],
   [
    "Pre-trained",
    "assets/videos/physics_iq/case0023_all/1_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/physics_iq/case0023_all/2_flowonly_3500.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/physics_iq/case0023_all/3_videomae_3250.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/physics_iq/case0023_all/4_vjepa_5250.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/physics_iq/case0023_all/5_ours_runA_5750.mp4"
   ]
  ]
 },
 {
  "set": "physiq",
  "title": "Box lowered over a ball (case 0099, right view)",
  "prompt": "A clear acrylic box suspended from a cord hangs above a tennis ball with a smiley face drawn on it positioned on a wooden table. The box is lowered to cover the ball.",
  "videos": [
   [
    "Ground truth",
    "assets/videos/physics_iq/case0099_all/0_gt.mp4"
   ],
   [
    "Pre-trained",
    "assets/videos/physics_iq/case0099_all/1_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/physics_iq/case0099_all/2_flowonly_3500.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/physics_iq/case0099_all/3_videomae_3250.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/physics_iq/case0099_all/4_vjepa_5250.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/physics_iq/case0099_all/5_ours_runA_5750.mp4"
   ]
  ]
 },
 {
  "set": "physiq",
  "title": "Magnet and rotating wrench (case 0101, center view)",
  "prompt": "A powerful magnet is placed on the table facing a black rotating platform that rotates clockwise. A small metal wrench is placed on the platform and is rotating towards the magnet.",
  "videos": [
   [
    "Ground truth",
    "assets/videos/physics_iq/case0101_all/0_gt.mp4"
   ],
   [
    "Pre-trained",
    "assets/videos/physics_iq/case0101_all/1_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/physics_iq/case0101_all/2_flowonly_3500.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/physics_iq/case0101_all/3_videomae_3250.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/physics_iq/case0101_all/4_vjepa_5250.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/physics_iq/case0101_all/5_ours_runA_5750.mp4"
   ]
  ]
 },
 {
  "set": "phyco",
  "title": "Ball drop",
  "prompt": "A ball falls onto the ground naturally due to gravity.",
  "videos": [
   [
    "Ground truth",
    "assets/videos/phyco/phyco_ball_drop_v2_01391_all/0_gt.mp4"
   ],
   [
    "Pre-trained",
    "assets/videos/phyco/phyco_ball_drop_v2_01391_all/1_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/phyco/phyco_ball_drop_v2_01391_all/2_flowonly_3500.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/phyco/phyco_ball_drop_v2_01391_all/3_videomae_3250.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/phyco/phyco_ball_drop_v2_01391_all/4_vjepa_5250.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/phyco/phyco_ball_drop_v2_01391_all/5_ours_runA_5750.mp4"
   ]
  ]
 },
 {
  "set": "phyco",
  "title": "Ball drop",
  "prompt": "A ball falls onto the ground naturally due to gravity.",
  "videos": [
   [
    "Ground truth",
    "assets/videos/phyco/phyco_ball_drop_v2_02114_all/0_gt.mp4"
   ],
   [
    "Pre-trained",
    "assets/videos/phyco/phyco_ball_drop_v2_02114_all/1_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/phyco/phyco_ball_drop_v2_02114_all/2_flowonly_3500.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/phyco/phyco_ball_drop_v2_02114_all/3_videomae_3250.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/phyco/phyco_ball_drop_v2_02114_all/4_vjepa_5250.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/phyco/phyco_ball_drop_v2_02114_all/5_ours_runA_5750.mp4"
   ]
  ]
 },
 {
  "set": "phyco",
  "title": "Several balls drop",
  "prompt": "Three balls are dropped onto a platform with low restitution.",
  "videos": [
   [
    "Ground truth",
    "assets/videos/phyco/phyco_ball_drop_v3_05781_all/0_gt.mp4"
   ],
   [
    "Pre-trained",
    "assets/videos/phyco/phyco_ball_drop_v3_05781_all/1_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/phyco/phyco_ball_drop_v3_05781_all/2_flowonly_3500.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/phyco/phyco_ball_drop_v3_05781_all/3_videomae_3250.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/phyco/phyco_ball_drop_v3_05781_all/4_vjepa_5250.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/phyco/phyco_ball_drop_v3_05781_all/5_ours_runA_5750.mp4"
   ]
  ],
  "main": "gt"
 },
 {
  "set": "phyco",
  "title": "Brick sliding on a slab",
  "prompt": "A rectangular brick of mass 1kg is placed on a slab and given an initial velocity of 2m/s. This initial velocity makes it move along the slab in a straight fashion.",
  "videos": [
   [
    "Ground truth",
    "assets/videos/phyco/phyco_friction_slide_flat_v2_02492_all/0_gt.mp4"
   ],
   [
    "Pre-trained",
    "assets/videos/phyco/phyco_friction_slide_flat_v2_02492_all/1_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/phyco/phyco_friction_slide_flat_v2_02492_all/2_flowonly_3500.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/phyco/phyco_friction_slide_flat_v2_02492_all/3_videomae_3250.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/phyco/phyco_friction_slide_flat_v2_02492_all/4_vjepa_5250.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/phyco/phyco_friction_slide_flat_v2_02492_all/5_ours_runA_5750.mp4"
   ]
  ],
  "main": "gt"
 },
 {
  "set": "stock",
  "title": "Ink in water",
  "prompt": "A blob of black ink drops into clear water against a white background, spreading downward and outward in billowing, curling tendrils.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/real_world/ink_in_water/pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/real_world/ink_in_water/flow_only.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/real_world/ink_in_water/videomae.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/real_world/ink_in_water/vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/real_world/ink_in_water/ours.mp4"
   ]
  ],
  "main": "real"
 },
 {
  "set": "stock",
  "title": "Box jump",
  "prompt": "A person in black sportswear on an outdoor green training court crouches, swings their arms and jumps up onto a low orange plyometric box, landing in a squat on top of it.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/real_world/box_jump/cosmos_pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/real_world/box_jump/flow_only.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/real_world/box_jump/videomae.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/real_world/box_jump/vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/real_world/box_jump/ours_runA.mp4"
   ]
  ]
 },
 {
  "set": "stock",
  "title": "Water sloshing",
  "prompt": "Close-up of clear water sloshing inside a glass against a white background, the surface forming waves that splash against the side and settle again.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/real_world/water_sloshing/pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/real_world/water_sloshing/flow_only.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/real_world/water_sloshing/videomae.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/real_world/water_sloshing/vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/real_world/water_sloshing/ours.mp4"
   ]
  ],
  "main": "real"
 },
 {
  "set": "stock",
  "title": "Wind turbine",
  "prompt": "A large white wind turbine stands over rolling farmland under an overcast sky, its three long blades turning steadily around the hub.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/real_world/wind_turbine/pretrained.mp4"
   ],
   [
    "SFT",
    "assets/videos/real_world/wind_turbine/flow_only.mp4"
   ],
   [
    "VideoREPA w/ VideoMAE",
    "assets/videos/real_world/wind_turbine/videomae.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/real_world/wind_turbine/vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/real_world/wind_turbine/ours.mp4"
   ]
  ],
  "main": "real"
 },
 {
  "set": "vp1",
  "title": "",
  "prompt": "Skateboard rolls swiftly over the bumpy sidewalk.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/videophy1/vp1_020/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/videophy1/vp1_020/4_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/videophy1/vp1_020/5_ours_lam0.4_5000.mp4"
   ]
  ]
 },
 {
  "set": "vp1",
  "title": "",
  "prompt": "Water flowing out from a pipe.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/videophy1/vp1_220_all/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/videophy1/vp1_220_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/videophy1/vp1_220_all/3_ours.mp4"
   ]
  ]
 },
 {
  "set": "vp1",
  "title": "",
  "prompt": "A mixer spins, thoroughly blending the batter in the bowl.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/videophy1/vp1_182_all/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/videophy1/vp1_182_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/videophy1/vp1_182_all/3_ours.mp4"
   ]
  ]
 },
 {
  "set": "vp1",
  "title": "",
  "prompt": "Water flows out of a silver faucet into a sink.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/videophy1/vp1_169_all/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/videophy1/vp1_169_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/videophy1/vp1_169_all/3_ours.mp4"
   ]
  ]
 },
 {
  "set": "vp2",
  "title": "",
  "prompt": "A surfer performs a sharp turn on their board, creating a spray of water.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/videophy2/vp2t_457_all/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/videophy2/vp2t_457_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/videophy2/vp2t_457_all/3_ours.mp4"
   ]
  ]
 },
 {
  "set": "vp2",
  "title": "",
  "prompt": "A tennis ball rolls down a grassy hill, stopping short of a small pond.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/videophy2/vp2t_169_all/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/videophy2/vp2t_169_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/videophy2/vp2t_169_all/3_ours.mp4"
   ]
  ]
 },
 {
  "set": "vp2",
  "title": "",
  "prompt": "A person wades through thick mud, their boots sinking deeply with each step, leaving distinct footprints.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/videophy2/vp2t_348_all/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/videophy2/vp2t_348_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/videophy2/vp2t_348_all/3_ours.mp4"
   ]
  ]
 },
 {
  "set": "vp2",
  "title": "",
  "prompt": "A luger's sled impacts a small snowbank at the edge of the track, causing a slight spray of snow.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/videophy2/vp2t_111_all/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/videophy2/vp2t_111_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/videophy2/vp2t_111_all/3_ours.mp4"
   ]
  ]
 },
 {
  "set": "t2v",
  "title": "",
  "prompt": "An ice cube is dropped into a glass of orange juice, splashes and floats at the surface.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/t2v/demo2_003_all/1_pretrained.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/t2v/demo2_003_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/t2v/demo2_003_all/3_ours.mp4"
   ]
  ]
 },
 {
  "set": "t2v",
  "title": "",
  "prompt": "Water is poured from a clear jug into an empty glass until the glass is full.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/t2v/demo2_006_all/1_pretrained_s3.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/t2v/demo2_006_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/t2v/demo2_006_all/3_ours.mp4"
   ]
  ],
  "main": "t2v"
 },
 {
  "set": "t2v",
  "title": "",
  "prompt": "A grey stone is dropped into a tall glass of water and sinks to the bottom.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/t2v/demo2_001_all/1_pretrained_s7.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/t2v/demo2_001_all/2_vjepa.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/t2v/demo2_001_all/demo2_001_s2.mp4"
   ]
  ],
  "main": "t2v"
 },
 {
  "set": "t2v",
  "title": "",
  "prompt": "A glass falls off a table onto a hard floor and shatters into pieces.",
  "videos": [
   [
    "Pre-trained",
    "assets/videos/t2v/demo6_glass_all/demo6_glass_s7.mp4"
   ],
   [
    "VideoREPA w/ V-JEPA",
    "assets/videos/t2v/demo6_glass_all/vjepa_s0.mp4"
   ],
   [
    "SoPhy (ours)",
    "assets/videos/t2v/demo6_glass_all/demo6_glass_s6.mp4"
   ]
  ],
  "main": "t2v"
 }
];
