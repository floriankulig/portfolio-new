/** x, y (up), z in meters, plus how strongly the dot is drawn (1 = normal). */
type Dot = [number, number, number, number];
type Vec = [number, number, number];
type Shape = { size: number; sample: () => Vec; weight?: number };
type Scene = { dots: Dot[]; project: (dot: Dot, sway: number) => Vec };

export const DOT_COUNT = 2200;
/** Width / height of the canvas. */
export const ASPECT = 1.6;

const random = (from: number, to: number) => from + Math.random() * (to - from);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const line = (a: Vec, b: Vec, weight = 1, density = 0.12): Shape => ({
  size: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * density,
  weight,
  sample: () => {
    const t = Math.random();
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  },
});

/** Surface of a limb between two joints. */
const limb = (a: Vec, b: Vec, radius: number): Shape => {
  const axis: Vec = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const length = Math.hypot(...axis);
  return {
    size: 2 * Math.PI * radius * (length + radius),
    sample: () => {
      const t = Math.random();
      const n: Vec = [random(-1, 1), random(-1, 1), random(-1, 1)];
      const along =
        (n[0] * axis[0] + n[1] * axis[1] + n[2] * axis[2]) / length ** 2;
      const side = n.map((v, i) => v - along * axis[i]);
      const scale = radius / (Math.hypot(...side) || 1);
      return a.map((v, i) => v + t * axis[i] + side[i] * scale) as Vec;
    },
  };
};

const ball = (c: Vec, radius: number, weight = 1): Shape => ({
  size: 4 * Math.PI * radius ** 2,
  weight,
  sample: () => {
    const y = random(-1, 1);
    const angle = random(0, 2 * Math.PI);
    const r = Math.sqrt(1 - y * y);
    return [
      c[0] + radius * r * Math.cos(angle),
      c[1] + radius * y,
      c[2] + radius * r * Math.sin(angle),
    ];
  },
});

/** The twelve edges of a box, given its center and full size. */
const box = (c: Vec, s: Vec, density?: number): Shape[] => {
  const at = (x: number, y: number, z: number): Vec => [
    c[0] + (x * s[0]) / 2,
    c[1] + (y * s[1]) / 2,
    c[2] + (z * s[2]) / 2,
  ];
  return [-1, 1].flatMap((i) =>
    [-1, 1].flatMap((j) => [
      line(at(-1, i, j), at(1, i, j), 1, density),
      line(at(i, -1, j), at(i, 1, j), 1, density),
      line(at(i, j, -1), at(i, j, 1), 1, density),
    ])
  );
};

const floor = (x: [number, number], z: number, size: number): Shape => ({
  size,
  weight: 0.4,
  sample: () => [random(...x), 0, random(-z, z)],
});

interface Pose {
  lean?: number;
  /** Elbow, hand, knee and foot of the right (z < 0) and left (z > 0) side. */
  arms: [Vec, Vec][];
  legs: [Vec, Vec][];
}

/** A humanoid facing +x, or -x when flipped. */
const humanoid = ({ lean = 0, arms, legs }: Pose, x = 0, flip = 1): Shape[] => {
  const at = ([px, py, pz]: Vec): Vec => [x + flip * px, py, flip * pz];
  const parts = [-1, 1].flatMap((side, i) => {
    const shoulder: Vec = [lean, 1.4, side * 0.21];
    const hip: Vec = [0, 0.9, side * 0.1];
    const [elbow, hand] = arms[i];
    const [knee, foot] = legs[i];
    const toe: Vec = [foot[0] + 0.17, foot[1] - 0.02, foot[2]];
    return [
      limb(at(shoulder), at(elbow), 0.05),
      limb(at(elbow), at(hand), 0.042),
      ball(at(hand), 0.06),
      limb(at(hip), at(knee), 0.075),
      limb(at(knee), at(foot), 0.055),
      limb(at(foot), at(toe), 0.04),
      limb(at([lean * 0.9, 1.33, side * 0.09]), at([0, 0.95, side * 0.07]), 0.11),
    ];
  });
  return [
    ...parts,
    limb(at([lean, 1.4, -0.21]), at([lean, 1.4, 0.21]), 0.06),
    ball(at([lean * 1.2 + 0.02, 1.64, 0]), 0.115),
  ];
};

const car = (x: number, z: number): Shape[] => [
  ...box([x, 0.55, z], [4.4, 0.7, 1.8], 0.32),
  ...box([x - 0.2, 1.2, z], [2.2, 0.6, 1.5], 0.32),
];

/** Fills a scene with dots and frames it for the camera. */
const createScene = (
  shapes: Shape[],
  camera: { yaw: number; pitch: number; distance: number }
): Scene => {
  const total = shapes.reduce((sum, { size }) => sum + size, 0);
  const pick = () => {
    let rest = Math.random() * total;
    return shapes.find(({ size }) => (rest -= size) <= 0) ?? shapes[0];
  };
  const dots = Array.from({ length: DOT_COUNT }, (): Dot => {
    const { sample, weight = 1 } = pick();
    return [...sample(), weight];
  });

  const view = ([x, y, z]: Dot, sway: number): [number, number] => {
    const yaw = camera.yaw + sway;
    const u = x * Math.cos(yaw) - z * Math.sin(yaw);
    const v = x * Math.sin(yaw) + z * Math.cos(yaw);
    const depth =
      camera.distance + v * Math.cos(camera.pitch) - y * Math.sin(camera.pitch);
    return [
      u / depth,
      -(y * Math.cos(camera.pitch) + v * Math.sin(camera.pitch)) / depth,
    ];
  };

  const views = dots.map((dot) => view(dot, 0));
  const [xs, ys] = [0, 1].map((i) => views.map((v) => v[i]));
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const scale = 0.9 * Math.min(ASPECT / (right - left), 1 / (bottom - top));

  // Sorted from left to right, so dots travel short ways between scenes.
  dots.sort((a, b) => view(a, 0)[0] - view(b, 0)[0]);

  return {
    dots,
    project: (dot, sway) => {
      const [x, y] = view(dot, sway);
      return [
        (x - (left + right) / 2) * scale,
        (y - (top + bottom) / 2) * scale,
        dot[3],
      ];
    },
  };
};

const driving = () => {
  const dashes = Array.from({ length: 7 }, (_, i) =>
    line([-13 + i * 4, 0, 1.8], [-11 + i * 4, 0, 1.8], 0.8, 0.3)
  );
  // Predicted path of the ego car, changing lanes to overtake.
  const path = Array.from({ length: 24 }, (_, i): Vec => {
    const t = i / 23;
    return [-6 + 11.5 * t, 0.05, 3.6 * t * t * (3 - 2 * t)];
  });
  return createScene(
    [
      line([-13, 0, -1.9], [13, 0, -1.9], 0.8, 0.25),
      line([-13, 0, 5.5], [13, 0, 5.5], 0.8, 0.25),
      ...dashes,
      ...path.slice(1).map((point, i) => line(path[i], point, 2, 0.5)),
      ...car(-8.5, 0),
      ...car(4, 0),
      ...car(9.5, 3.6),
      floor([-13, 13], 7, 6),
    ],
    { yaw: -0.75, pitch: 0.62, distance: 24 }
  );
};

const handling = () =>
  createScene(
    [
      ...humanoid({
        lean: 0.06,
        arms: [
          [[0.12, 1.12, -0.27], [0.42, 1.1, -0.2]],
          [[0.12, 1.12, 0.27], [0.42, 1.1, 0.2]],
        ],
        legs: [
          [[0.08, 0.48, -0.12], [-0.02, 0.06, -0.13]],
          [[0.14, 0.48, 0.12], [0.1, 0.06, 0.13]],
        ],
      }),
      ...box([0.58, 1.12, 0], [0.34, 0.3, 0.36], 0.22),
      // Shelf with boxes
      ...[0.05, 0.75, 1.45].flatMap((y) =>
        box([1.5, y, 0], [0.5, 0.04, 1.5], 0.1)
      ),
      ...[-0.75, 0.75].flatMap((z) => [
        line([1.25, 0, z], [1.25, 1.95, z]),
        line([1.75, 0, z], [1.75, 1.95, z]),
      ]),
      ...box([1.5, 0.95, -0.4], [0.34, 0.34, 0.4], 0.14),
      ...box([1.5, 0.23, 0.35], [0.34, 0.3, 0.5], 0.14),
      ...box([1.5, 1.63, 0.2], [0.34, 0.3, 0.4], 0.14),
      floor([-0.7, 1.9], 0.9, 0.35),
    ],
    { yaw: 0.45, pitch: 0.16, distance: 6 }
  );

const boxing = () => {
  const stance: Pose["legs"] = [
    [[-0.1, 0.48, -0.17], [-0.32, 0.06, -0.2]],
    [[0.25, 0.5, 0.14], [0.22, 0.06, 0.15]],
  ];
  const ropes = [0.6, 1.0, 1.4].flatMap((y) => [
    line([-1.7, y, 1.3], [1.7, y, 1.3], 0.6, 0.06),
    line([-1.7, y, -1.3], [-1.7, y, 1.3], 0.6, 0.06),
    line([1.7, y, -1.3], [1.7, y, 1.3], 0.6, 0.06),
  ]);
  return createScene(
    [
      // Throwing a straight punch
      ...humanoid(
        {
          lean: 0.14,
          arms: [
            [[0.22, 1.2, -0.26], [0.36, 1.46, -0.14]],
            [[0.42, 1.42, 0.16], [0.72, 1.48, 0.06]],
          ],
          legs: stance,
        },
        -0.55
      ),
      // Guarding
      ...humanoid(
        {
          lean: -0.02,
          arms: [
            [[0.14, 1.16, -0.24], [0.26, 1.5, -0.1]],
            [[0.18, 1.18, 0.24], [0.3, 1.5, 0.12]],
          ],
          legs: stance,
        },
        0.6,
        -1
      ),
      ...ropes,
      ...[-1.7, 1.7].map((x) => line([x, 0, 1.3], [x, 1.55, 1.3], 1, 0.14)),
      floor([-1.7, 1.7], 1.3, 0.4),
    ],
    { yaw: 0.25, pitch: 0.16, distance: 6 }
  );
};

const soccer = () => {
  const path = Array.from({ length: 16 }, (_, i): Vec => {
    const t = i / 15;
    return [0.75 + 1.85 * t, 0.12 + 2.6 * t - 1.75 * t * t, -0.1 + 0.6 * t];
  });
  const net = Array.from({ length: 9 }, (_, i) => i / 8);
  return createScene(
    [
      ...humanoid({
        lean: -0.08,
        arms: [
          [[0.1, 1.18, -0.42], [0.28, 1.1, -0.6]],
          [[-0.24, 1.2, 0.4], [-0.42, 1.1, 0.56]],
        ],
        legs: [
          [[0.3, 0.62, -0.1], [0.58, 0.3, -0.1]],
          [[0.03, 0.48, 0.12], [-0.08, 0.06, 0.13]],
        ],
      }),
      ball([0.75, 0.12, -0.1], 0.11, 1.6),
      ...path.slice(1).map((point, i) => line(path[i], point, 2, 0.05)),
      // Goal
      line([2.6, 0, -1.3], [2.6, 1.6, -1.3], 1.2, 0.2),
      line([2.6, 0, 1.3], [2.6, 1.6, 1.3], 1.2, 0.2),
      line([2.6, 1.6, -1.3], [2.6, 1.6, 1.3], 1.2, 0.2),
      ...net.flatMap((t) => [
        line([3.1, 0, -1.3 + 2.6 * t], [2.6, 1.6, -1.3 + 2.6 * t], 0.5, 0.05),
        line([3.1 - 0.5 * t, 1.6 * t, -1.3], [3.1 - 0.5 * t, 1.6 * t, 1.3], 0.5, 0.05),
      ]),
      line([2.6, 0, -1.9], [2.6, 0, 1.9], 0.8, 0.08),
      floor([-0.6, 2.6], 1.2, 0.3),
    ],
    { yaw: 0.4, pitch: 0.18, distance: 6 }
  );
};

export const createScenes = (): Scene[] => [
  driving(),
  handling(),
  boxing(),
  soccer(),
];
