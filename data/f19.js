/*
 * Foundations Ch 19 — Computer Graphics
 * Forouzan, Foundations of Computer Science (5th ed.)
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 * Covered in the book: object modelling (point = 1-D array, line/object = 2-D array with "connected to"),
 * moving objects (translation x+a, y+b, z+c; rotation matrices about X/Y/Z, Figure 19.5; reflection),
 * rendering (lighting, shading, shadowing, texture, blur), animation (change of shape, size, color,
 * orientation, angle). NOT covered: scaling matrices, homogeneous coordinates, reflection matrices,
 * supersampling, ray tracing — these appear only as distractors / derived values marked (not in the textbook).
 * Rotation convention (Figure 19.5): [x2 y2 z2]^T = M · [x1 y1 z1]^T with the standard counter-clockwise
 * matrices. NOTE: the printed Z-axis matrix has a typo in its bottom row (–sin Φ 0 1); since the book says
 * z does not change for a Z rotation, the row must be (0 0 1). Questions avoid depending on the typo.
 */
QuizBank.register({
  id: "f19",
  title: "Foundations Ch 19 — Computer Graphics",
  pdfOffset: 470,
  questions: [
    // ---------------- 19.1 Object Modelling ----------------
    {
      id: "F19-01",
      section: "19.1 Object Modelling",
      q: "According to the textbook, which of the following statements about object modelling are true?",
      options: [
        { t: "A point can be represented by a one-dimensional array holding its (x, y, z) coordinates.", c: true, p: 471,
          e: "Correct. Figure 19.1 stores P as the 1-D array [4 6 3] (x, y, z)." },
        { t: "A line can be represented by a two-dimensional array built from its two end points.", c: true, p: 471,
          e: "Correct. The line PQ is a 2-D array with one row per end point (coordinates + 'connected to')." },
        { t: "An object can be represented by a two-dimensional array listing each point's coordinates and the points it is connected to.", c: true, p: 472,
          e: "Correct. Figure 19.3 defines object ABCDE by a connection diagram (Point, x, y, z, Connected to)." },
        { t: "A single point must be stored as a two-dimensional 3 × 3 array.", c: false, p: 471,
          e: "Incorrect. A point needs only a one-dimensional array of its three coordinates." },
        { t: "A line is stored only by its slope and intercept, not by its end points.", c: false, p: 471,
          e: "Incorrect. The book defines a line by its beginning and end points (not by slope/intercept)." }
      ]
    },
    {
      id: "F19-02",
      section: "19.1 Object Modelling",
      q: "A line segment runs from P(1, 5, 2) to Q(7, 3, 4). Using the textbook's representation, which of the following statements are true?",
      options: [
        { t: "It is stored as a two-dimensional array with one row for P and one row for Q.", c: true, p: 471,
          e: "Correct. A line = 2-D array whose rows are its two end points (Figure 19.2)." },
        { t: "The row for Q holds x = 7, y = 3, z = 4 and 'connected to' = P.", c: true, p: 472,
          e: "Correct. Each row lists the point's coordinates and the point it is connected to; Q is connected to P." },
        { t: "The length of PQ is 6.", c: false, p: 472,
          e: "Incorrect. Length = √(6² + (−2)² + 2²) = √44 ≈ 6.63, not 6 (distance formula, not in the textbook)." },
        { t: "Point P alone must be stored as a 3 × 3 array.", c: false, p: 471,
          e: "Incorrect. A point is a one-dimensional array [1 5 2]." },
        { t: "A third point lying on the segment must also be stored to define the line.", c: false, p: 471,
          e: "Incorrect. Two points (beginning and end) are enough to define the line." }
      ]
    },
    {
      id: "F19-03",
      section: "19.1 Object Modelling",
      q: "The connection diagram below defines object ABCDE (Figure 19.3). Which of the following statements are true?",
      code: "Point   x  y  z   Connected to\n  A     0  6  0   B C\n  B     4  2  0   C A E\n  C     0  0  0   D E B\n  D     4  0  2   C E\n  E     0  3  4   D C B",
      options: [
        { t: "Point C is at the origin.", c: true, p: 472,
          e: "Correct. C = (0, 0, 0)." },
        { t: "Point D lies in the XZ plane (y = 0).", c: true, p: 472,
          e: "Correct. D = (4, 0, 2) has y = 0." },
        { t: "Point A lies on the Y axis.", c: true, p: 472,
          e: "Correct. A = (0, 6, 0): x = 0 and z = 0, so it is on the Y axis." },
        { t: "Point E is connected to D, C and B.", c: true, p: 472,
          e: "Correct. E's 'Connected to' column lists D, C, B." },
        { t: "Exactly two points have z = 0.", c: false, p: 472,
          e: "Incorrect. A (0,6,0), B (4,2,0) and C (0,0,0) all have z = 0 — three points." }
      ]
    },
    // ---------------- 19.2 Moving Objects ----------------
    {
      id: "F19-04",
      section: "19.2 Moving Objects",
      q: "Which of the following are listed in the textbook as ways an object can be moved?",
      options: [
        { t: "Translation", c: true, p: 473,
          e: "Correct. Every point is moved by adding a, b, c to x, y, z." },
        { t: "Rotation", c: true, p: 473,
          e: "Correct. Rotation around the X, Y and Z axes (Figure 19.5)." },
        { t: "Reflection", c: true, p: 473,
          e: "Correct. The object is turned around a wall, like a mirror image." },
        { t: "Rendering", c: false, p: 475,
          e: "Incorrect. Rendering displays the model as a 3-D image (lighting, shading, …); it is not a movement." },
        { t: "Scaling", c: false, p: 476,
          e: "Incorrect. Scaling is not one of the three movements the book lists (not in the textbook as a movement); size changes appear only under animation." }
      ]
    },
    {
      id: "F19-05",
      section: "19.2.1 Translation",
      q: "Point P(3, −2, 5) is translated with a = 2, b = 4, c = −1. What are the new coordinates of P?",
      options: [
        { t: "(5, 2, 4)", c: true, p: 473,
          e: "Correct. x1 = 3+2 = 5, y1 = −2+4 = 2, z1 = 5+(−1) = 4." },
        { t: "(1, −6, 6)", c: false, p: 473,
          e: "Incorrect. This subtracts the translation amounts instead of adding them." },
        { t: "(6, −8, −5)", c: false, p: 473,
          e: "Incorrect. This multiplies the coordinates by a, b, c; translation adds them." },
        { t: "(5, −6, 4)", c: false, p: 473,
          e: "Incorrect. y1 = −2 + 4 = 2, not −6." },
        { t: "None of the above", c: false, p: 473,
          e: "Incorrect. (5, 2, 4) is listed." }
      ]
    },
    {
      id: "F19-06",
      section: "19.2.1 Translation",
      q: "The object of Figure 19.3 — A(0,6,0), B(4,2,0), C(0,0,0), D(4,0,2), E(0,3,4) — is translated with a = 1, b = −2, c = 3. Which of the following new rows of the connection diagram are correct?",
      options: [
        { t: "A → (1, 4, 3)", c: true, p: 473,
          e: "Correct. (0+1, 6−2, 0+3) = (1, 4, 3)." },
        { t: "B → (5, 0, 3)", c: true, p: 473,
          e: "Correct. (4+1, 2−2, 0+3) = (5, 0, 3)." },
        { t: "C → (1, −2, 3)", c: true, p: 473,
          e: "Correct. (0+1, 0−2, 0+3) = (1, −2, 3)." },
        { t: "D → (5, −2, 5)", c: true, p: 473,
          e: "Correct. (4+1, 0−2, 2+3) = (5, −2, 5)." },
        { t: "E → (1, 1, 7), still connected to D, C, B", c: true, p: 473,
          e: "Correct. (0+1, 3−2, 4+3) = (1, 1, 7); translation changes coordinates only, not the 'connected to' column." }
      ]
    },
    {
      id: "F19-07",
      section: "19.2.1 Translation",
      q: "A translation moves point P(2, 5, 1) to P'(6, 3, −2). Which of the following statements are true?",
      options: [
        { t: "a = 4", c: true, p: 473,
          e: "Correct. a = 6 − 2 = 4." },
        { t: "b = −2", c: true, p: 473,
          e: "Correct. b = 3 − 5 = −2." },
        { t: "c = 3", c: false, p: 473,
          e: "Incorrect. c = −2 − 1 = −3." },
        { t: "The same translation moves the origin to (4, −2, −3).", c: true, p: 473,
          e: "Correct. (0+4, 0−2, 0−3) = (4, −2, −3)." },
        { t: "The 'connected to' column of the connection diagram must be recomputed after the translation.", c: false, p: 473,
          e: "Incorrect. Only x, y, z of each point change; the connections between points stay the same (Figure 19.4)." }
      ]
    },
    {
      id: "F19-08",
      section: "19.2.2 Rotation",
      q: "Which of the following statements about rotation, as described in the textbook, are true?",
      options: [
        { t: "When a point is rotated around the X axis, its x value does not change.", c: true, p: 473,
          e: "Correct. The first row of the X-axis matrix is (1 0 0), so x2 = x1." },
        { t: "When a point is rotated around the Y axis, its y value does not change.", c: true, p: 473,
          e: "Correct. The middle row of the Y-axis matrix is (0 1 0)." },
        { t: "Rotation requires trigonometric functions (sin Φ, cos Φ) to compute the new coordinates.", c: true, p: 474,
          e: "Correct. The book notes that trigonometric functions show how x, y and z change." },
        { t: "When a point is rotated around the Z axis, its z value changes by cos Φ.", c: false, p: 474,
          e: "Incorrect. Around the Z axis the z value does not change." },
        { t: "Translation also requires sin and cos of an angle.", c: false, p: 473,
          e: "Incorrect. Translation only adds constants a, b, c to x, y, z." }
      ]
    },
    {
      id: "F19-09",
      section: "19.2.2 Rotation",
      q: "Using the book's convention [x2 y2 z2]ᵀ = M · [x1 y1 z1]ᵀ, which matrix M (rows separated by ';') rotates a point by Φ = 90° around the **X** axis?",
      options: [
        { t: "[1 0 0; 0 0 −1; 0 1 0]", c: true, p: 474,
          e: "Correct. X-axis matrix [1 0 0; 0 cosΦ −sinΦ; 0 sinΦ cosΦ] with cos 90° = 0, sin 90° = 1." },
        { t: "[1 0 0; 0 0 1; 0 −1 0]", c: false, p: 474,
          e: "Incorrect. This is the rotation by −90° (sin −90° = −1) around the X axis." },
        { t: "[0 0 1; 0 1 0; −1 0 0]", c: false, p: 474,
          e: "Incorrect. This is the 90° rotation around the Y axis (y unchanged)." },
        { t: "[0 −1 0; 1 0 0; 0 0 1]", c: false, p: 474,
          e: "Incorrect. This is the 90° rotation around the Z axis (z unchanged)." },
        { t: "None of the above", c: false, p: 474,
          e: "Incorrect. Option (a) is the correct matrix." }
      ]
    },
    {
      id: "F19-10",
      section: "19.2.2 Rotation",
      q: "Point P(2, 3, 4) is rotated using the matrices of Figure 19.5. Which of the following results are correct?",
      options: [
        { t: "90° around the X axis → (2, −4, 3)", c: true, p: 474,
          e: "Correct. y2 = 0·3 − 1·4 = −4, z2 = 1·3 + 0·4 = 3, x unchanged." },
        { t: "90° around the Y axis → (4, 3, −2)", c: true, p: 474,
          e: "Correct. x2 = 0·2 + 1·4 = 4, z2 = −1·2 + 0·4 = −2, y unchanged." },
        { t: "180° around the Z axis → (−2, −3, 4)", c: true, p: 474,
          e: "Correct. cos 180° = −1, sin 180° = 0: x2 = −2, y2 = −3, z unchanged." },
        { t: "90° around the Z axis → (3, −2, 4)", c: false, p: 474,
          e: "Incorrect. x2 = 0·2 − 1·3 = −3, y2 = 1·2 + 0·3 = 2, so (−3, 2, 4); (3, −2, 4) is the −90° result. (The printed bottom row '−sinΦ 0 1' is a typo for '0 0 1'; z does not change.)" },
        { t: "180° around the X axis → (2, −3, −4)", c: true, p: 474,
          e: "Correct. y2 = −3, z2 = −4, x unchanged." }
      ]
    },
    {
      id: "F19-11",
      section: "19.2.2 Rotation",
      q: "Point P(1, 2, 3) is rotated by 90° around two axes in turn (Figure 19.5 matrices). Which of the following statements are true?",
      options: [
        { t: "Rotating first around X, then around Y gives (2, −3, −1).", c: true, p: 474,
          e: "Correct. X 90°: (1, −3, 2); then Y 90°: x = 0·1 + 1·2 = 2, y = −3, z = −1·1 + 0·2 = −1." },
        { t: "Rotating first around Y, then around X also gives (2, −3, −1).", c: false, p: 474,
          e: "Incorrect. Y 90°: (3, 2, −1); then X 90°: (3, 1, 2). The order of rotations matters." },
        { t: "The order of the two rotations never affects the result.", c: false, p: 474,
          e: "Incorrect. Matrix multiplication is not commutative: (2, −3, −1) ≠ (3, 1, 2)." },
        { t: "The distance of the point from the origin stays √14 after the rotations.", c: true, p: 474,
          e: "Correct. 1² + 2² + 3² = 14 and 2² + 3² + 1² = 14; rotation preserves distance (not stated in the textbook)." },
        { t: "A rotation around the Y axis leaves the x value unchanged.", c: false, p: 473,
          e: "Incorrect. Around the Y axis the y value is unchanged; x and z change." }
      ]
    },
    {
      id: "F19-12",
      section: "19.2 Moving Objects",
      q: "Point P(1, 1, 0) is first translated with a = 0, b = 4, c = 2, and then rotated by 180° around the Z axis. What are the final coordinates?",
      options: [
        { t: "(−1, −5, 2)", c: true, p: 474,
          e: "Correct. Translation: (1, 5, 2). Z 180° (cos = −1, sin = 0): (−1, −5, 2); z unchanged." },
        { t: "(−1, 3, 2)", c: false, p: 474,
          e: "Incorrect. This is the result of rotating first and translating second." },
        { t: "(1, 5, 2)", c: false, p: 473,
          e: "Incorrect. This is only the translated point; the rotation was not applied." },
        { t: "(−1, −5, −2)", c: false, p: 474,
          e: "Incorrect. A rotation around the Z axis does not change z." },
        { t: "None of the above", c: false, p: 474,
          e: "Incorrect. (−1, −5, 2) is listed." }
      ]
    },
    {
      id: "F19-13",
      section: "19.2.2 Rotation",
      q: "Which of the following points are left unchanged by a 90° rotation around the Z axis?",
      options: [
        { t: "(0, 0, 5)", c: true, p: 474,
          e: "Correct. x = y = 0 stay 0 and z never changes for a Z rotation: points on the Z axis stay fixed." },
        { t: "(0, 0, 0)", c: true, p: 474,
          e: "Correct. The origin is on the rotation axis." },
        { t: "(5, 0, 0)", c: false, p: 474,
          e: "Incorrect. x2 = −sin90°·0 + cos90°·5 = 0, y2 = sin90°·5 = 5 → (0, 5, 0)." },
        { t: "(0, 5, 0)", c: false, p: 474,
          e: "Incorrect. x2 = −1·5 = −5, y2 = 0 → (−5, 0, 0)." },
        { t: "(1, 1, 0)", c: false, p: 474,
          e: "Incorrect. x2 = 0·1 − 1·1 = −1, y2 = 1·1 + 0·1 = 1 → (−1, 1, 0)." }
      ]
    },
    {
      id: "F19-14",
      section: "19.2.3 Reflection",
      q: "Which of the following statements about reflection are true?",
      options: [
        { t: "Reflection turns an object around a wall, like holding the object in front of a mirror.", c: true, p: 474,
          e: "Correct. This is the book's description (Figure 19.6)." },
        { t: "Reflecting through a wall lying in the YZ plane (x = 0) maps (3, 4, 5) to (−3, 4, 5).", c: true, p: 474,
          e: "Correct. Only the coordinate perpendicular to the wall changes sign (derived; the book gives no reflection formula)." },
        { t: "Reflection is just a translation by twice the distance to the wall.", c: false, p: 474,
          e: "Incorrect. A translation moves all points by the same vector; a reflection flips the object (mirror image)." },
        { t: "The math of reflection is simplest when the wall is not along one of the axes.", c: false, p: 474,
          e: "Incorrect. The book says the math becomes very complex if the wall is not along one of the axes." },
        { t: "Reflection changes only the 'connected to' column of the connection diagram.", c: false, p: 474,
          e: "Incorrect. Reflection changes the coordinates of the points, not their connections." }
      ]
    },
    // ---------------- 19.3 Rendering ----------------
    {
      id: "F19-15",
      section: "19.3 Rendering",
      q: "Which of the following actions are involved in rendering, according to the textbook?",
      options: [
        { t: "Lighting", c: true, p: 475,
          e: "Correct. Defines location and intensity of light on each part of the object." },
        { t: "Shading", c: true, p: 475,
          e: "Correct. Used where a high level of lighting is not needed, to look natural." },
        { t: "Shadowing", c: true, p: 475,
          e: "Correct. The opposite of lighting." },
        { t: "Texture (mapping)", c: true, p: 475,
          e: "Correct. Shows different materials and surface changes such as bumps and grains." },
        { t: "Blur", c: true, p: 475,
          e: "Correct. Used when an object moves rapidly from one scene to another." }
      ]
    },
    {
      id: "F19-16",
      section: "19.3 Rendering",
      q: "Which of the following statements about rendering are **NOT** true? (Select the false statements.)",
      options: [
        { t: "Shading is used in places that need a high level of lighting.", c: true, p: 475,
          e: "Select (NOT true). Shading is used in places that do NOT need a high level of lighting." },
        { t: "Blur is used to remove any trace of motion so a fast-moving object looks perfectly sharp.", c: true, p: 475,
          e: "Select (NOT true). Blur is applied when an object moves rapidly, to help the viewer recognize the change." },
        { t: "Shadowing is described as the opposite of lighting.", c: false, p: 475,
          e: "True statement, so not selected." },
        { t: "Texture helps show surface changes such as bumps and grains.", c: false, p: 475,
          e: "True statement, so not selected." },
        { t: "The intensity of the light depends on the material property of the object.", c: false, p: 475,
          e: "True statement (19.3.1 Lighting), so not selected." }
      ]
    },
    // ---------------- 19.4 Animation ----------------
    {
      id: "F19-17",
      section: "19.4 Animation",
      q: "Animation is achieved by showing a series of frames. Which of the following are methods the textbook lists for changing from frame to frame?",
      options: [
        { t: "Change of shape", c: true, p: 475,
          e: "Correct. Different shapes in different frames (Figure 19.7)." },
        { t: "Change of size", c: true, p: 476,
          e: "Correct. Same shape, different size in each frame (Figure 19.8)." },
        { t: "Change of color", c: true, p: 476,
          e: "Correct. Same shape, different color in each frame (Figure 19.9)." },
        { t: "Change of orientation", c: true, p: 476,
          e: "Correct. Same shape, different orientation (Figure 19.10)." },
        { t: "Change of screen resolution", c: false, p: 475,
          e: "Incorrect (not in the textbook). The five methods are shape, size, color, orientation and angle." }
      ]
    },
    // ---------------- 19.5 Summary ----------------
    {
      id: "F19-18",
      section: "19.5 End-Chapter Materials",
      q: "Which of the following are main topics (steps) of computer graphics covered in this chapter?",
      options: [
        { t: "Object modelling", c: true, p: 471,
          e: "Correct. Section 19.1: representing points, lines and objects with arrays." },
        { t: "Moving objects", c: true, p: 473,
          e: "Correct. Section 19.2: translation, rotation and reflection." },
        { t: "Rendering", c: true, p: 475,
          e: "Correct. Section 19.3: lighting, shading, shadowing, texture, blur." },
        { t: "Animation", c: true, p: 475,
          e: "Correct. Section 19.4: change of shape, size, color, orientation, angle." },
        { t: "Supersampling", c: false, p: 477,
          e: "Incorrect (not in the textbook). Supersampling is an anti-aliasing technique and is not discussed in this chapter." }
      ]
    }
  ]
});
