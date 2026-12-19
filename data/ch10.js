/*
 * Chapter 10 — Computer Graphics
 * 每題 5 個選項，正確答案 1~5 個不等 (c:true 表示正確)。
 * p = 課本印刷頁碼；PDF 頁碼 = p - pdfOffset。
 */
QuizBank.register({
  id: "ch10",
  title: "Chapter 10 — Computer Graphics",
  pdfOffset: 531, // 課本頁碼 532 = PDF 第 1 頁
  questions: [
    // ---------------- 10.1 The Scope of Computer Graphics ----------------
    {
      id: "10-01",
      section: "10.1 The Scope of Computer Graphics",
      q: "Which of the following are applications of **3D graphics** (rather than 2D graphics or image processing)?",
      options: [
        { t: "Producing the images a player sees from the virtual world of a video game", c: true, p: 536,
          e: "Correct. A video game is an encoded 3D virtual environment; the player's images are produced by 3D graphics technology." },
        { t: "Drawing an image with Microsoft Paint", c: false, p: 534,
          e: "Incorrect. Paint draws dots, lines, ovals and rectangles on a flat canvas: a 2D graphics application." },
        { t: "Designing the layout of magazine pages", c: false, p: 569,
          e: "Incorrect. Page layout manipulates flat 2D shapes and text (Chapter Review Problem 1): 2D graphics." },
        { t: "Rendering the frames of an animated feature film from a virtual set", c: true, p: 536,
          e: "Correct. Animated motion pictures are made by \"photographing\" a 3D virtual environment, just like video games." },
        { t: "Removing red-eye from a digital photograph", c: false, p: 534,
          e: "Incorrect. Touching up photographs manipulates an existing flat image (2D graphics / image-processing territory), not a 3D scene." }
      ]
    },
    {
      id: "10-02",
      section: "10.1 The Scope of Computer Graphics",
      q: "Which of the following statements are true?",
      options: [
        { t: "2D graphics converts two-dimensional shapes (circles, rectangles, letters) into patterns of pixels.", c: true, p: 535,
          e: "Correct. 2D graphics is about producing images from flat shapes." },
        { t: "Image processing analyzes the pixels of an image to identify patterns that can enhance or \"understand\" it.", c: true, p: 535,
          e: "Correct. In short, 2D graphics produces images while image processing analyzes them." },
        { t: "Image processing focuses on converting geometric shapes into pixel patterns.", c: false, p: 535,
          e: "Incorrect. That describes 2D graphics; image processing analyzes existing pixels." },
        { t: "In 3D graphics, the scene being \"photographed\" must exist as a physical reality.", c: false, p: 535,
          e: "Incorrect. The scene exists only as a collection of data and algorithms — 3D graphics photographs virtual worlds." },
        { t: "Constructing the scene is the computationally intense step, while producing the image is the creative, artistic step.", c: false, p: 535,
          e: "Incorrect. It is the reverse: building the scene is creative/artistic; producing the image is computationally intense." }
      ]
    },
    // ---------------- 10.2 Overview of 3D Graphics ----------------
    {
      id: "10-03",
      section: "10.2 Overview of 3D Graphics",
      q: "Which of the following are the fundamental steps of creating and displaying an image using 3D graphics?",
      options: [
        { t: "Modeling", c: true, p: 537,
          e: "Correct. Step 1: construct the scene from digitally encoded data and algorithms (like building a movie set)." },
        { t: "Rendering", c: true, p: 537,
          e: "Correct. Step 2: compute the 2D image of the scene as seen by a camera at a specified position." },
        { t: "Displaying", c: true, p: 538,
          e: "Correct. Step 3: the image in the frame buffer is displayed (or stored for later display)." },
        { t: "Morphing", c: false, p: 565,
          e: "Incorrect. Morphing is an animation effect in which one object appears to change into another, not a basic step of producing an image." },
        { t: "Supersampling", c: false, p: 566,
          e: "Incorrect. Supersampling is a blurring technique for moving objects in animation frames, not one of the three steps." }
      ]
    },
    {
      id: "10-04",
      section: "10.2 Overview of 3D Graphics",
      q: "Which of the following statements about the 3D graphics paradigm (Figure 10.1) are true?",
      options: [
        { t: "In a perspective projection, all projectors extend from a common point called the center of projection (view point).", c: true, p: 538,
          e: "Correct. Objects are projected along straight lines (projectors) from the center of projection." },
        { t: "In a parallel projection the projectors are parallel, producing a \"true\" profile useful for engineering drawings.", c: true, p: 538,
          e: "Correct. This is the contrast the textbook draws with perspective projection." },
        { t: "The image window is the restricted portion of the projection plane that defines the boundaries of the final image.", c: true, p: 538,
          e: "Correct. Only what projects into the image window appears in the final picture." },
        { t: "A perspective projection produces a projection similar to what the human eye sees.", c: true, p: 538,
          e: "Correct. Perspective projection mimics human vision (distant objects look smaller)." },
        { t: "The image window corresponds to the rectangle shown in the viewfinder of an analog camera.", c: true, p: 538,
          e: "Correct. The viewfinder shows more than the picture; the marked rectangle (image window) bounds the actual photograph." }
      ]
    },
    {
      id: "10-05",
      section: "10.2 Overview of 3D Graphics",
      q: "The center of projection is at the origin and the projection plane is z = 2 (perspective projection; a point (x, y, z) projects to (2x/z, 2y/z, 2)). Which of the following are correct?",
      options: [
        { t: "(6, 3, 6) projects to (2, 1, 2)", c: true, p: 537,
          e: "Correct. 2·6/6 = 2, 2·3/6 = 1." },
        { t: "(4, −2, 8) projects to (1, −0.5, 2)", c: true, p: 537,
          e: "Correct. 2·4/8 = 1, 2·(−2)/8 = −0.5." },
        { t: "(3, 3, 12) projects to (0.5, 0.5, 2)", c: true, p: 537,
          e: "Correct. 2·3/12 = 0.5 for both x and y." },
        { t: "(10, 0, 4) projects to (2.5, 0, 2)", c: false, p: 537,
          e: "Incorrect. 2·10/4 = 5, so the image point is (5, 0, 2)." },
        { t: "(1, 1, 4) and (2, 2, 8) project to the same image point.", c: true, p: 538,
          e: "Correct. Both give (0.5, 0.5, 2): they lie on the same projector from the center of projection, so the nearer one would hide the farther one." }
      ]
    },
    {
      id: "10-06",
      section: "10.2 Overview of 3D Graphics",
      q: "A 6-foot straight pole is parallel to the projection plane. One end of the pole is 12 feet from the center of projection, and the projector from the center of projection to that end meets the projection plane 3 feet from the center of projection. How long is the image of the pole on the projection plane?",
      options: [
        { t: "0.5 feet", c: false, p: 569,
          e: "Incorrect. Scale factor is 3/12 = 1/4, so the image is 6 × 1/4 = 1.5 ft." },
        { t: "1.5 feet", c: true, p: 569,
          e: "Correct. By similar triangles the scale factor is 3/12 = 1/4 (the pole is parallel to the plane), so 6 × 1/4 = 1.5 ft (cf. Review Problem 5)." },
        { t: "2 feet", c: false, p: 569,
          e: "Incorrect. 2 ft would need a scale factor of 1/3; the actual factor is 3/12 = 1/4." },
        { t: "3 feet", c: false, p: 569,
          e: "Incorrect. 3 ft is the distance to the projection plane, not the image length (6 × 3/12 = 1.5 ft)." },
        { t: "24 feet", c: false, p: 569,
          e: "Incorrect. That multiplies by 12/3 instead of 3/12; a perspective image on a nearer plane is smaller, 1.5 ft." }
      ]
    },
    {
      id: "10-07",
      section: "10.2 Overview of 3D Graphics",
      q: "A rendered image is stored in the frame buffer as a bit map. How many bytes does the frame buffer need for one 1920 × 1080 image with 24-bit colour per pixel?",
      options: [
        { t: "2,073,600 bytes", c: false, p: 538,
          e: "Incorrect. That is just the pixel count 1920 × 1080; each pixel needs 3 bytes." },
        { t: "6,220,800 bytes", c: true, p: 538,
          e: "Correct. 1920 × 1080 = 2,073,600 pixels × 3 bytes (24 bits) = 6,220,800 bytes (about 5.9 MiB)." },
        { t: "8,294,400 bytes", c: false, p: 538,
          e: "Incorrect. That would be 32 bits (4 bytes) per pixel." },
        { t: "49,766,400 bytes", c: false, p: 538,
          e: "Incorrect. 49,766,400 is the number of BITS (2,073,600 × 24); divide by 8 to get 6,220,800 bytes." },
        { t: "4,147,200 bytes", c: false, p: 538,
          e: "Incorrect. That would be 16 bits (2 bytes) per pixel." }
      ]
    },
    // ---------------- 10.3 Modeling ----------------
    {
      id: "10-08",
      section: "10.3 Modeling",
      q: "Which of the following statements about modeling an object's shape are true?",
      options: [
        { t: "An object's shape is usually described as a collection of small flat polygons called planar patches.", c: true, p: 540,
          e: "Correct. Together they form a polygonal mesh approximating the shape." },
        { t: "Triangles are popular patches because three vertices is the minimum number of points that identify a flat surface in 3D space.", c: true, p: 540,
          e: "Correct. Each triangle is represented by its three vertices." },
        { t: "A polygonal mesh is represented as the collection of the vertices of its planar patches.", c: true, p: 540,
          e: "Correct. This is how the mesh is stored." },
        { t: "Shapes with precise formulas (e.g. r² = x² + y² + z² for a sphere) are rendered directly from the formula rather than from a mesh.", c: false, p: 541,
          e: "Incorrect. Formulas are only tools to construct meshes; using meshes for everything gives a uniform, efficient rendering process." },
        { t: "Digitizing obtains mesh vertices by touching a physical model's surface with a pen device that records 3D positions.", c: true, p: 542,
          e: "Correct. This brute-force approach is used when a shape defies elegant mathematical description." }
      ]
    },
    {
      id: "10-09",
      section: "10.3 Modeling",
      q: "A triangular planar patch has vertices A(1, 0, 0), B(0, 2, 0) and C(0, 0, 2). Which of the following vectors are normal (perpendicular) to the patch?",
      options: [
        { t: "(2, 1, 1)", c: true, p: 549,
          e: "Correct. AB = (−1,2,0), AC = (−1,0,2); AB × AC = (4, 2, 2) = 2·(2, 1, 1)." },
        { t: "(−4, −2, −2)", c: true, p: 549,
          e: "Correct. It is −1 × (4, 2, 2): parallel to the normal (pointing to the other side)." },
        { t: "(1, 2, 2)", c: false, p: 549,
          e: "Incorrect. Not a multiple of (2,1,1); e.g. dot with AB = −1 + 4 = 3 ≠ 0." },
        { t: "(1, 1, 1)", c: false, p: 549,
          e: "Incorrect. Dot with AB = −1 + 2 = 1 ≠ 0, so it is not perpendicular to the patch." },
        { t: "(0, 1, −1)", c: false, p: 549,
          e: "Incorrect. Its dot product with the normal (2,1,1) is 0, so it lies IN the plane (it is B − C scaled), not normal to it." }
      ]
    },
    {
      id: "10-10",
      section: "10.3 Modeling",
      q: "Suppose the points (1, 0, 0), (0, 1, 0) and (0, 0, 1) are the vertices of a planar patch. Which of the following line segments is/are normal to the surface of the patch?",
      options: [
        { t: "The segment from (1, 0, 0) to (2, 1, 1)", c: true, p: 570,
          e: "Correct. The patch lies in x + y + z = 1, normal (1,1,1) [= (B−A)×(C−A)]. Direction (1,1,1) is parallel to it." },
        { t: "The segment from (0, 0, 1) to (−1, −1, 0)", c: true, p: 570,
          e: "Correct. Direction (−1,−1,−1) is parallel to the normal (1,1,1)." },
        { t: "The segment from (0, 1, 0) to (1, 1, 0)", c: false, p: 570,
          e: "Incorrect. Direction (1,0,0) is not parallel to (1,1,1)." },
        { t: "The segment from (1, 0, 0) to (0, 1, 0)", c: false, p: 570,
          e: "Incorrect. That is an edge of the patch; direction (−1,1,0) lies in the plane (dot with (1,1,1) = 0)." },
        { t: "The segment from (0, 0, 0) to (1, 1, 1)", c: true, p: 570,
          e: "Correct. Direction (1,1,1) is exactly the normal direction (it even passes through the patch's centroid (1/3,1/3,1/3))." }
      ]
    },
    {
      id: "10-11",
      section: "10.3 Modeling",
      q: "Which of the following sets of four points are coplanar, and so could be the vertices of a single planar patch?",
      options: [
        { t: "(0,0,0) (1,0,0) (0,1,0) (0,0,1)", c: false, p: 570,
          e: "Not coplanar: the first three lie in z = 0 but (0,0,1) does not (Review Problem 16). Determinant of the edge vectors = 1 ≠ 0." },
        { t: "(0,0,0) (0,1,1) (0,2,1) (0,1,0)", c: true, p: 548,
          e: "Coplanar: every point has x = 0 (the patch in Section 10.3 Exercise 1)." },
        { t: "(1,0,0) (0,1,0) (0,0,1) (1,1,−1)", c: true, p: 540,
          e: "Coplanar: all satisfy x + y + z = 1 (1 + 1 − 1 = 1)." },
        { t: "(0,0,0) (1,1,0) (1,0,1) (0,1,1)", c: false, p: 540,
          e: "Not coplanar: det[(1,1,0),(1,0,1),(0,1,1)] = −2 ≠ 0 (these are vertices of a tetrahedron)." },
        { t: "(0,0,0) (1,1,0) (1,1,1) (0,0,1)", c: true, p: 540,
          e: "Coplanar: all satisfy x = y. Determinant of the edge vectors = 0." }
      ]
    },
    {
      id: "10-12",
      section: "10.3 Modeling",
      q: "A polygonal mesh consists of the following patches. Which of the following statements about the mesh are true?",
      code: "Patch 1: (0,0,0) (0,2,0) (2,2,0) (2,0,0)\nPatch 2: (0,0,0) (1,1,1) (2,0,0)\nPatch 3: (2,0,0) (1,1,1) (2,2,0)\nPatch 4: (2,2,0) (1,1,1) (0,2,0)\nPatch 5: (0,2,0) (1,1,1) (0,0,0)",
      options: [
        { t: "It describes a pyramid with a square base and apex (1, 1, 1).", c: true, p: 570,
          e: "Correct. Patch 1 is a 2×2 square in z = 0; patches 2–5 are triangles joining each base edge to (1,1,1) (Review Problem 12)." },
        { t: "The mesh has 5 distinct vertices.", c: true, p: 570,
          e: "Correct. Four base corners plus the apex." },
        { t: "The mesh has 8 distinct edges.", c: true, p: 570,
          e: "Correct. 4 base edges + 4 edges to the apex (check: V − E + F = 5 − 8 + 5 = 2)." },
        { t: "Patch 1 lies in the plane z = 0.", c: true, p: 570,
          e: "Correct. All four of its vertices have z = 0." },
        { t: "All five patches are triangles.", c: false, p: 570,
          e: "Incorrect. Patch 1 has four vertices (a square); only patches 2–5 are triangles." }
      ]
    },
    {
      id: "10-13",
      section: "10.3 Modeling",
      q: "Which of the following statements about Bezier curves are true?",
      options: [
        { t: "A curved segment in 3D space can be defined by only a few points called control points.", c: true, p: 541,
          e: "Correct. That is the essence of Bezier curves." },
        { t: "The curve appears pulled toward the control points that do not mark its ends.", c: true, p: 541,
          e: "Correct. Two control points mark the ends; moving the others twists the curve (Figure 10.3)." },
        { t: "The curve always passes through every one of its control points.", c: false, p: 541,
          e: "Incorrect. It passes through the two end points but is only pulled toward the others." },
        { t: "Bezier techniques cannot be extended beyond curves to describe surfaces.", c: false, p: 541,
          e: "Incorrect. They extend to Bezier surfaces, an efficient first step toward polygonal meshes for complex surfaces." },
        { t: "A Bezier curve is defined by exactly two control points.", c: false, p: 541,
          e: "Incorrect. Two points only give the ends; Figure 10.3 uses four control points, two of which distort the curve." }
      ]
    },
    {
      id: "10-14",
      section: "10.3 Modeling",
      q: "For which of the following is a procedural model (including particle systems) an appropriate way to obtain the polygonal mesh, according to the textbook?",
      options: [
        { t: "A mountain range", c: true, p: 542,
          e: "Correct. Grown by repeatedly subdividing triangles and moving midpoints (Figure 10.4)." },
        { t: "Clouds, smoke or the flames of a fire", c: true, p: 542,
          e: "Correct. Gaseous substances defy geometric modeling and digitizing; procedural models / particle systems are used." },
        { t: "A crowd scene (e.g., a mob at a rock concert)", c: true, p: 544,
          e: "Correct. Crowd scenes are listed among particle-system applications." },
        { t: "A forest of similar-but-unique trees", c: true, p: 543,
          e: "Correct. Branching rules (a \"grammar\") can grow many realistic, individually different trees." },
        { t: "Water sloshing in a container", c: true, p: 543,
          e: "Correct. A particle system (water as marble-sized particles) is used; outer particles become mesh vertices." }
      ]
    },
    {
      id: "10-15",
      section: "10.3 Modeling",
      q: "A procedural model grows a mountain range from a single triangle: each step connects the midpoints of every triangle's edges (splitting it into 4) and then moves the midpoints. Which of the following are correct?",
      options: [
        { t: "After 1 step there are 4 triangles.", c: true, p: 542,
          e: "Correct. Connecting the 3 midpoints splits the triangle into 4 (Figure 10.4b)." },
        { t: "After 3 steps there are 64 triangles.", c: true, p: 543,
          e: "Correct. Each step multiplies the count by 4: 4³ = 64." },
        { t: "After 2 steps the mesh has 15 distinct vertices.", c: true, p: 543,
          e: "Correct. Vertices after n steps = (2ⁿ+1)(2ⁿ+2)/2; n = 2 gives 5·6/2 = 15 (n = 1 gives 6)." },
        { t: "After 2 steps there are 12 triangles.", c: false, p: 543,
          e: "Incorrect. 4² = 16 triangles." },
        { t: "The original triangle's three vertices are held fixed while midpoints are moved.", c: true, p: 542,
          e: "Correct. Only the midpoints move in 3D space, distorting the triangles." }
      ]
    },
    {
      id: "10-16",
      section: "10.3 Modeling",
      q: "Consider fractals such as the von Koch curve, where each straight segment is replaced by 4 segments, each one-third as long. Which of the following are true?",
      options: [
        { t: "A fractal is self-similar: each portion, when magnified, looks like a copy of the whole.", c: true, p: 544,
          e: "Correct. Self-similarity is the hallmark of fractals." },
        { t: "Fractals are usually formed by a recursive process.", c: true, p: 544,
          e: "Correct. Each activation packs in smaller copies of the pattern." },
        { t: "Starting from one segment, two refinements produce 16 segments.", c: true, p: 544,
          e: "Correct. 1 → 4 → 4² = 16 segments, each 1/9 of the original length." },
        { t: "After two refinements the total length of the curve is unchanged.", c: false, p: 544,
          e: "Incorrect. Length grows by 4/3 per refinement: (4/3)² = 16/9 of the original (16 segments × 1/9)." },
        { t: "A fractal's Hausdorff dimension is less than its topological dimension.", c: false, p: 544,
          e: "Incorrect. It is the opposite: the Hausdorff dimension is GREATER than the topological dimension." }
      ]
    },
    {
      id: "10-17",
      section: "10.3 Modeling",
      q: "Which of the following statements about texture mapping are true?",
      options: [
        { t: "It associates a predefined image with an object's surface, similar to applying wallpaper.", c: true, p: 545,
          e: "Correct. E.g., an image of stone masonry applied to a rectangular solid yields a stone wall." },
        { t: "The texture image may be a digital photograph, an artist's rendering, or a computer-generated image.", c: true, p: 545,
          e: "Correct. Typical textures: brick walls, wood grain, marble facades." },
        { t: "It is too slow to be used in real-time applications such as video games.", c: false, p: 545,
          e: "Incorrect. It is efficient and widely used precisely in real-time-sensitive applications like interactive video games." },
        { t: "It changes the polygonal mesh so that the surface acquires real geometric bumps.", c: false, p: 545,
          e: "Incorrect. The mesh is unchanged; rendering just looks up the colour of the corresponding point in the image." },
        { t: "It works best on highly curved surfaces such as a beach ball.", c: false, p: 545,
          e: "Incorrect. It works best on relatively flat surfaces; heavy distortion on curved surfaces looks artificial." }
      ]
    },
    {
      id: "10-18",
      section: "10.3 Modeling",
      q: "Which of the following is **NOT** contained in (or linked from) a scene graph?",
      options: [
        { t: "The objects of the scene with their location, size and orientation", c: false, p: 546,
          e: "Is contained (so not the answer): each object's placement data is linked into the scene graph." },
        { t: "Objects representing light sources", c: false, p: 546,
          e: "Is contained (so not the answer): the scene graph links to special light-source objects." },
        { t: "An object representing the camera, with its location, orientation and focal properties", c: false, p: 546,
          e: "Is contained (so not the answer): the camera is recorded in the scene graph." },
        { t: "The bit map of pixels produced by rendering", c: true, p: 538,
          e: "This is the answer (NOT contained). The rendered bit map is stored in the frame buffer, which is the OUTPUT of rendering the scene graph." },
        { t: "Background scenery and props of the virtual world", c: false, p: 546,
          e: "Is contained (so not the answer): like a studio set-up, it holds camera, lights, props and background scenery." }
      ]
    },
    // ---------------- 10.4 Rendering ----------------
    {
      id: "10-19",
      section: "10.4 Rendering",
      q: "Which of the following statements about light-surface interaction are true?",
      options: [
        { t: "Specular light tends to portray the colour of the original light source.", c: true, p: 550,
          e: "Correct. It has minimal contact with the surface." },
        { t: "Diffuse light tends to portray the colour of the object.", c: true, p: 550,
          e: "Correct. Its prolonged contact with the surface makes it subject to the material's absorption." },
        { t: "Specular light is visible from a wide range of directions.", c: false, p: 550,
          e: "Incorrect. That describes diffuse light; specular light is seen only when reflected toward the viewer, appearing as highlights." },
        { t: "Anisotropic surfaces, such as satin, can shift from shiny to dull as they are rotated.", c: true, p: 551,
          e: "Correct. Their specular/diffuse ratio depends on the direction of incoming light; isotropic surfaces reflect symmetrically." },
        { t: "Ambient light comes from a particular light source in a particular direction.", c: false, p: 550,
          e: "Incorrect. Ambient light is stray, scattered light NOT associated with any particular source or direction." }
      ]
    },
    {
      id: "10-20",
      section: "10.4 Rendering",
      q: "Which of the following pairings of a visual effect with the lighting term or shading technique that produces it are correct?",
      options: [
        { t: "A bright white glint on a polished red apple — specular light", c: true, p: 550,
          e: "Correct. Highlights come from specular reflection and show the light source's colour (white), not the apple's." },
        { t: "The dim, uniform colour of the side of a ball facing away from the only lamp — ambient light", c: true, p: 550,
          e: "Correct. That hemisphere is not lit directly; it is seen by ambient light, which looks uniformly dark." },
        { t: "The red colour seen over most of the lit side of a matte red ball — diffuse light", c: true, p: 550,
          e: "Correct. Diffuse light scatters widely and carries the object's colour." },
        { t: "A sphere looking faceted, like a cut gem — Phong shading", c: false, p: 557,
          e: "Incorrect. Facets result from FLAT shading; Phong shading produces a smoothly curved appearance." },
        { t: "An orange's dimpled peel simulated without adding extra patches — bump mapping", c: true, p: 558,
          e: "Correct. Bump mapping varies the apparent surface orientation so the surface looks rough." }
      ]
    },
    {
      id: "10-21",
      section: "10.4 Rendering",
      q: "A smooth, shiny planar patch has vertices (0,0,0), (0,2,0), (2,2,0), (2,0,0). A light ray from (0, 0, 1) strikes the patch at (1, 1, 0). Through which of the following points will the reflected ray pass?",
      options: [
        { t: "(2, 2, 1)", c: true, p: 571,
          e: "Correct. Incoming direction (1,1,−1); the patch lies in z = 0 (normal along z), so the reflection is (1,1,1): (1,1,0) + 1·(1,1,1) = (2,2,1)." },
        { t: "(3, 3, 2)", c: true, p: 571,
          e: "Correct. (1,1,0) + 2·(1,1,1) = (3,3,2)." },
        { t: "(0, 0, 1)", c: false, p: 571,
          e: "Incorrect. That is the light's origin; reflection angle equals incidence angle but on the other side of the normal." },
        { t: "(1, 1, 1)", c: false, p: 571,
          e: "Incorrect. That point lies along the normal at (1,1,0), not along the reflected ray (1,1,1) direction." },
        { t: "(3, 3, 1)", c: false, p: 571,
          e: "Incorrect. Reaching x = y = 3 requires t = 2, giving z = 2, not 1." }
      ]
    },
    {
      id: "10-22",
      section: "10.4 Rendering",
      q: "Which of the following statements about refraction are true?",
      options: [
        { t: "When a light ray passes from air into water, it bends toward the normal.", c: true, p: 551,
          e: "Correct. Entering a material with a higher refractive index bends the ray toward the normal." },
        { t: "Dense materials tend to have a higher refractive index than less dense materials.", c: true, p: 551,
          e: "Correct. The refractive index is related to density." },
        { t: "A ray entering a material with a lower refractive index bends toward the normal.", c: false, p: 551,
          e: "Incorrect. Into a lower refractive index, the ray bends AWAY from the normal." },
        { t: "The angle of refraction is always exactly twice the incidence angle.", c: false, p: 551,
          e: "Incorrect. The bending depends on the refractive indexes of the materials (not in the textbook: Snell's law), not a fixed factor." },
        { t: "The traditional rendering pipeline handles refraction for transparent objects.", c: false, p: 552,
          e: "Incorrect. The rendering pipeline deals with opaque objects, so refraction is not an issue there; ray tracing can handle it." }
      ]
    },
    {
      id: "10-23",
      section: "10.4 Rendering",
      q: "A buoy holds a light 12 feet above still water. An observer whose eyes are 4 feet above the water stands 20 feet (horizontally) from the buoy. How far from the buoy (horizontally) will the observer see the light's reflection on the water?",
      options: [
        { t: "5 feet", c: false, p: 571,
          e: "Incorrect. 5 ft is the distance from the OBSERVER, not from the buoy (20 − 15 = 5)." },
        { t: "10 feet", c: false, p: 571,
          e: "Incorrect. Equal angles require 12/x = 4/(20 − x); x = 10 gives 1.2 vs 0.4." },
        { t: "12 feet", c: false, p: 571,
          e: "Incorrect. 12/12 = 1 but 4/8 = 0.5; the angles would differ." },
        { t: "15 feet", c: true, p: 571,
          e: "Correct. Angle of incidence = angle of reflection ⇒ 12/x = 4/(20 − x) ⇒ 240 − 12x = 4x ⇒ x = 15 ft (cf. Review Problem 24)." },
        { t: "16 feet", c: false, p: 571,
          e: "Incorrect. 12/16 = 0.75 but 4/4 = 1; the angles would differ." }
      ]
    },
    {
      id: "10-24",
      section: "10.4 Rendering",
      q: "The vertices (1,0,0), (1,1,1), (1,0,2) of a planar patch are listed counter-clockwise as seen from OUTSIDE the object. A ray of light starting at which of the following points would strike the patch from the outside?",
      options: [
        { t: "(2, 0, 0)", c: true, p: 571,
          e: "Outside. (B−A)×(C−A) = (0,1,1)×(0,0,2) = (2,0,0): by the right-hand rule the outside is the x > 1 side, and x = 2 > 1." },
        { t: "(2, 1, 1)", c: true, p: 571,
          e: "Outside: x = 2 > 1 (the side the outward normal (2,0,0) points to)." },
        { t: "(3, 2, 1)", c: true, p: 571,
          e: "Outside: x = 3 > 1." },
        { t: "(0, 0, 0)", c: false, p: 571,
          e: "Inside: x = 0 < 1, the side from which the vertices appear clockwise." },
        { t: "(−1, 5, 5)", c: false, p: 551,
          e: "Inside: x = −1 < 1. Listing vertices counter-clockwise from outside is how the mesh encodes which side is outside." }
      ]
    },
    {
      id: "10-25",
      section: "10.4 Rendering",
      q: "Which of the following statements about clipping and scan conversion are true?",
      options: [
        { t: "The view volume is the pyramid formed by lines from the center of projection through the corners of the image window.", c: true, p: 552,
          e: "Correct. Only objects intersecting it can appear in the image (Figure 10.8)." },
        { t: "Objects totally outside the view volume are discarded; organizing the scene graph as a tree lets whole branches be ignored.", c: true, p: 552,
          e: "Correct. Objects in different regions are stored in different branches." },
        { t: "Clipping compares each planar patch with the boundaries of the view volume and trims off the parts outside.", c: true, p: 553,
          e: "Correct. The result is meshes lying entirely within the view volume." },
        { t: "Scan conversion is also called rasterization, because an array of pixels is known as a raster.", c: true, p: 554,
          e: "Correct. It converts patches into horizontal rows of pixels called scan lines." },
        { t: "Scan conversion extends projectors from the center of projection through each pixel position and finds where they hit the patches.", c: true, p: 554,
          e: "Correct. Those intersection points are where the object's appearance must be determined." }
      ]
    },
    {
      id: "10-26",
      section: "10.4 Rendering",
      q: "Which of the following statements about hidden-surface removal are true?",
      options: [
        { t: "Back face elimination discards patches whose orientation faces away from the camera.", c: true, p: 555,
          e: "Correct. It is a specific, relatively straightforward version of hidden-surface removal." },
        { t: "Back face elimination alone solves the complete hidden-surface removal problem.", c: false, p: 555,
          e: "Incorrect. E.g., a car in front of a building: front-facing patches of both project to the same area; more is needed." },
        { t: "The painter's algorithm scan-converts the more distant objects first and lets closer objects overwrite them.", c: true, p: 555,
          e: "Correct. Objects are sorted by distance from the camera." },
        { t: "The painter's algorithm correctly handles intertwined objects.", c: false, p: 555,
          e: "Incorrect. It fails when, e.g., part of a tree is behind another object and part is in front." },
        { t: "A z-buffer stores the colour of each pixel of the final image.", c: false, p: 555,
          e: "Incorrect. Colours are in the frame buffer; the z-buffer (depth buffer) stores, per pixel, the distance to the object currently represented." }
      ]
    },
    {
      id: "10-27",
      section: "10.4 Rendering",
      q: "A z-buffer is initialized to the maximum distance 100. For one pixel P, points on five patches are considered in this order (distance from the camera, colour): A (40, red), B (70, green), C (25, blue), D (25, yellow), E (120, white). A point is rendered only if its distance is less than the z-buffer entry. Which of the following are true?",
      options: [
        { t: "The final colour of P in the frame buffer is blue.", c: true, p: 556,
          e: "Correct. A: 40 < 100 → red, z = 40. B: 70 > 40 skip. C: 25 < 40 → blue, z = 25. D: 25 is not < 25 skip. E: 120 > 25 skip." },
        { t: "The final z-buffer entry for P is 25.", c: true, p: 556,
          e: "Correct. It was last replaced when C was rendered." },
        { t: "The appearance (shading) of B's point is never computed for pixel P.", c: true, p: 556,
          e: "Correct. Its distance 70 exceeds the stored 40, so no action is taken — saving expensive shading work." },
        { t: "The frame-buffer entry for P is written three times.", c: false, p: 556,
          e: "Incorrect. Only A and C are written: 2 times." },
        { t: "If E had been considered first, it would have been rendered.", c: false, p: 556,
          e: "Incorrect. 120 is greater than the initial maximum 100, so E is too far away to be considered." }
      ]
    },
    {
      id: "10-28",
      section: "10.4 Rendering",
      q: "Which of the following statements about shading are true?",
      options: [
        { t: "Flat shading uses a patch's orientation for every point on it, so the image looks faceted.", c: true, p: 557,
          e: "Correct. It essentially renders the polygonal mesh itself (Figure 10.10)." },
        { t: "Gouraud shading computes appearance along the patch boundaries, then interpolates that appearance (colour) over the interior.", c: true, p: 557,
          e: "Correct. It converts orientation to colour first, then interpolates colour." },
        { t: "Phong shading interpolates surface orientation to each interior point and only then computes appearance.", c: true, p: 557,
          e: "Correct. It interpolates orientation, then converts to colour." },
        { t: "Gouraud shading is more likely than Phong shading to show a specular highlight inside a patch.", c: false, p: 558,
          e: "Incorrect. Phong is more likely, since it responds to changes in orientation within the patch." },
        { t: "Bump mapping adds randomness to the shading interpolation so the surface appears rough.", c: true, p: 558,
          e: "Correct. It creates small variations in apparent orientation (Figure 10.12)." }
      ]
    },
    {
      id: "10-29",
      section: "10.4 Rendering",
      q: "An object is covered by alternating orange and blue vertical stripes, each 1 cm wide. The pixel positions fall on points of the object spaced exactly 2 cm apart. Which of the following are true?",
      options: [
        { t: "The object may appear entirely orange.", c: true, p: 571,
          e: "True. The stripe pattern repeats every 2 cm, so every pixel samples the same phase; if that lands on orange, all pixels are orange." },
        { t: "The object may appear entirely blue.", c: true, p: 571,
          e: "True. Likewise if every sample lands on a blue stripe." },
        { t: "The image will correctly show alternating stripes.", c: false, p: 553,
          e: "False. With samples 2 cm apart there is at most one sample per stripe pair, so the stripes cannot be reproduced; this is aliasing." },
        { t: "If the object moves slightly, its colour may suddenly switch between orange and blue.", c: true, p: 553,
          e: "True. The sample points shift from one stripe colour to the other — the \"glittery\" aliasing effect." },
        { t: "Rendering each pixel as the average of a small area instead of a single point reduces the effect.", c: true, p: 553,
          e: "True. This is the compensation technique the textbook describes for aliasing." }
      ]
    },
    {
      id: "10-30",
      section: "10.4 Rendering",
      q: "Which of the following statements about rendering-pipeline hardware and software interfaces are true?",
      options: [
        { t: "Clipping, scan conversion, hidden-surface removal and shading are collectively known as the rendering pipeline.", c: true, p: 558,
          e: "Correct. These steps have been implemented directly in VLSI circuitry." },
        { t: "On a general-purpose computer, this hardware can be added as a graphics card attached to the bus as a specialized controller.", c: true, p: 558,
          e: "Correct. The graphics card (graphics adapter) reduces rendering time." },
        { t: "OpenGL and Direct3D are standard software interfaces between application software and graphics hardware.", c: true, p: 559,
          e: "Correct. OpenGL (nonproprietary, Silicon Graphics) and Direct3D (Microsoft) convert standard commands to hardware-specific instructions." },
        { t: "A modern GPU can also be used to compute general numeric simulations.", c: true, p: 559,
          e: "Correct. When not rendering, GPUs can calculate general numeric results phrased like rendering computations." },
        { t: "Drop shadows can be faked by squashing a copy of an object's mesh flat on the ground and colouring it dark.", c: true, p: 560,
          e: "Correct. The shadow is modeled as another object, overcoming a limitation of the local lighting model." }
      ]
    },
    {
      id: "10-31",
      section: "10.4 Rendering",
      q: "Which of the following statements is **NOT** true?",
      options: [
        { t: "3D graphics converts three-dimensional shapes into images.", c: false, p: 535,
          e: "True statement, so not the answer." },
        { t: "OpenGL is a proprietary interface developed by Microsoft for use only in Windows.", c: true, p: 559,
          e: "This is the answer (NOT true). OpenGL is a nonproprietary system developed by Silicon Graphics; Direct3D is Microsoft's." },
        { t: "The frame buffer stores the bit map of the rendered image's pixels.", c: false, p: 538,
          e: "True statement, so not the answer." },
        { t: "Texture mapping enhances surface detail by applying an image to a surface.", c: false, p: 545,
          e: "True statement, so not the answer." },
        { t: "Reflection and refraction are two common types of light-surface interaction.", c: false, p: 549,
          e: "True statement, so not the answer: light may be absorbed, reflected, or refracted." }
      ]
    },
    // ---------------- 10.5 Dealing with Global Lighting ----------------
    {
      id: "10-32",
      section: "10.5 Dealing with Global Lighting",
      q: "Which of the following statements about ray tracing are true?",
      options: [
        { t: "It follows a ray of light backward, from the pixel through the image window into the scene, toward its source.", c: true, p: 561,
          e: "Correct. Tracing starts at the pixel/center-of-projection line and backtracks to light sources." },
        { t: "Basic ray tracing captures diffuse light well, so its images tend to look dull.", c: false, p: 562,
          e: "Incorrect. Basic ray tracing traces only specular reflections, so objects tend to look shiny (radiosity looks dull)." },
        { t: "Distributed ray tracing traces a single, more precise ray from each reflection point.", c: false, p: 562,
          e: "Incorrect. It traces MULTIPLE rays from each point, each in a slightly different direction, to counter the shiny look." },
        { t: "In ray tracing, hidden-surface removal and shadows require a separate z-buffer pass.", c: false, p: 562,
          e: "Incorrect. Being a global lighting model, ray tracing solves hidden-surface removal and shadow detection naturally." },
        { t: "If every ray that hits a surface spawns one reflected and one refracted ray, and recursion is limited to 3 levels (the primary ray is level 1), at most 7 rays are traced for one pixel.", c: true, p: 562,
          e: "Correct. 1 + 2 + 4 = 7. Each activation recursively traces the incoming rays; splitting into reflection and refraction makes the work grow quickly." }
      ]
    },
    {
      id: "10-33",
      section: "10.5 Dealing with Global Lighting",
      q: "Which of the following statements about radiosity are true?",
      options: [
        { t: "A scene of 1,000 patches has 499,500 form factors, one for each pair of patches.", c: true, p: 563,
          e: "Correct. A unique form factor per pair: C(1000, 2) = 1000 × 999 / 2 = 499,500 — one reason radiosity is computationally intense." },
        { t: "It considers the total light energy (essentially diffuse light) radiated between pairs of planar patches.", c: true, p: 562,
          e: "Correct. It is a regional approach, unlike ray tracing's point-by-point approach." },
        { t: "Once computed, the results are independent of the camera, so new viewpoints can be rendered quickly.", c: true, p: 563,
          e: "Correct. This makes it popular in architectural design software." },
        { t: "It captures colour bleeding, where one object's colour affects the hue of nearby objects.", c: true, p: 563,
          e: "Correct. This is one of its merits." },
        { t: "Patch colours are interpolated among adjacent patches using techniques similar to Gouraud shading.", c: true, p: 563,
          e: "Correct. This gives a smoothly contoured rather than faceted surface. (Its drawback: specular detail is lost, so surfaces look dull.)" }
      ]
    },
    // ---------------- 10.6 Animation ----------------
    {
      id: "10-34",
      section: "10.6 Animation",
      q: "How many frames are required for a 90-minute animated production to be shown in a motion picture theater?",
      options: [
        { t: "2,160", c: false, p: 564,
          e: "Incorrect. That is 90 × 24; minutes must first be converted to seconds (5,400 s)." },
        { t: "129,600", c: true, p: 564,
          e: "Correct. The motion-picture standard is 24 frames/s: 90 × 60 × 24 = 129,600 frames (Review Problem 41)." },
        { t: "162,000", c: false, p: 565,
          e: "Incorrect. That uses 30 frames/s (5,400 × 30), not the 24 frames/s motion-picture standard." },
        { t: "324,000", c: false, p: 565,
          e: "Incorrect. That uses the 60 frames/s broadcast-video rate." },
        { t: "1,296,000", c: false, p: 564,
          e: "Incorrect. Ten times too large: 5,400 s × 24 = 129,600." }
      ]
    },
    {
      id: "10-35",
      section: "10.6 Animation",
      q: "Which of the following statements about animation basics are true?",
      options: [
        { t: "The standard display rate in the motion picture industry is 24 frames per second.", c: true, p: 564,
          e: "Correct. Broadcast video uses 60 frames/s (or 30 interwoven frames/s)." },
        { t: "A storyboard is a sequence of 2D sketches of scenes at key points in the story.", c: true, p: 565,
          e: "Correct. A typical animation project begins with a storyboard." },
        { t: "In-betweening produces the frames that fill the gaps between key frames.", c: true, p: 565,
          e: "Correct. Formerly done by assistant animators, now largely automated." },
        { t: "In a 3D animation project, the storyboard itself evolves into the final frames.", c: false, p: 566,
          e: "Incorrect. That is the 2D case; in 3D the storyboard guides construction of a virtual world that is then repeatedly \"photographed\"." },
        { t: "Morphing needs no control points; the software simply cross-fades the two key frames pixel by pixel.", c: false, p: 565,
          e: "Incorrect. Control points in the pre-morph frame are associated with features in the post-morph frame and guide the distortion." }
      ]
    },
    {
      id: "10-36",
      section: "10.6 Animation",
      q: "Which of the following statements about kinematics, dynamics and related techniques are true?",
      options: [
        { t: "Dynamics determines motion by applying the laws of physics to the forces acting on an object, e.g., the path of a bouncing ball.", c: true, p: 566,
          e: "Correct. Objects may be assigned direction, speed and mass to compute gravity and collision effects." },
        { t: "Kinematics describes motion in terms of how parts of an object move relative to each other, e.g., shoulder, elbow and wrist rotations.", c: true, p: 567,
          e: "Correct. It is used for articulated figures, modeled by joint movement patterns." },
        { t: "Motion capture records the positions of a living model, e.g., by photographing reflective tape on the body from multiple angles.", c: true, p: 567,
          e: "Correct. The recorded orientations are transferred to an animated character." },
        { t: "Avars are the polygonal patches that cover each section of a character's skeleton.", c: false, p: 567,
          e: "Incorrect. Avars (articulation/animation variables) are the points where the puppet-like \"strings\" attach to the model." },
        { t: "Simulating water sloshing in a container with a particle system under gravity is an application of kinematics.", c: false, p: 567,
          e: "Incorrect. Applying physical laws (gravity, particle interactions) to compute positions is dynamics." }
      ]
    }
  ]
});
