// ============================================================
//  DATA – All semesters, subjects, units, and PDF files
//  To add a real PDF, put the file in /pdfs/semester-X/... 
//  and set the 'file' property to the relative path.
// ============================================================
const DATA = {
  1: {
    name: 'Semester 1',
    subjects: {
      '101 – Computer Fundamentals and Applications': {
        credits: '3 credits · 7 units',
        units: [
          { title: '1. Introduction to Computer', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '2. Computer Hardware', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '3. Computer Software', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '4. Database Management System', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. Computer Network and Internet', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. Computer Security', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '7. Contemporary Technology', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
      '102 – Programming Fundamentals using C': {
        credits: '3 credits · 6 units',
        units: [
          { title: '1. Introduction to C Programming Language and Basics', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '2. Input/Output and Control Structures', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '3. Functions, Arrays and String', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '4. Structures, Unions, and Enumerations', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. Pointers and Dynamic Memory Allocation', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. File Handling, Command-Line Arguments, and Graphics', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
      '103 – Digital Logic Design': {
        credits: '3 credits · 5 units',
        units: [
          { title: '1. Number System and Digital Logic', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '2. Boolean Algebra and its Simplification', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '3. Combinational Logic Design', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '4. Sequential Logic Design', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. Counters and Registers', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
      '104 – Mathematics I': {
        credits: '3 credits · 6 units',
        units: [
          {
            title: '1. Logic, Relations, Functions, and Graphs',
            items: [
              { label: '1. Logic', file: '/pdfs/semester-1/mathematics/1_Logic.pdf' },
              { label: '2. Real Number system', file: '/pdfs/semester-1/mathematics/2_Real_Numbers.pdf' },
              { label: '3. Complex Number', file: '/pdfs/semester-1/mathematics/3_Complex_Numbers.pdf' },
              { label: '4. Relations', file: '/pdfs/semester-1/mathematics/4_Relations.pdf' },
              { label: '5. Functions', file: '/pdfs/semester-1/mathematics/5_Functions.pdf' },
              { label: '6. Logarithms Functions', file: '/pdfs/semester-1/mathematics/6_Logarithms.pdf' },
            ]
          },
          {
            title: '2. Sequence and Series',
            items: [
              { label: 'Arithmetic Progression', file: '/pdfs/semester-1/mathematics/AP.pdf' },
              { label: 'Geometric & Harmonic Progression', file: '/pdfs/semester-1/mathematics/GHP.pdf' },
              { label: 'Mean', file: '/pdfs/semester-1/mathematics/Mean.pdf' },
              { label: 'Sum of Natural Numbers', file: '/pdfs/semester-1/mathematics/Sum_Natural.pdf' },
            ]
          },
          {
            title: '3. Matrices and Determinants',
            items: [
              { label: 'Adjoint & Inverse', file: '/pdfs/semester-1/mathematics/Adjoint_Inverse.pdf' },
              { label: 'Determinant', file: '/pdfs/semester-1/mathematics/Determinant.pdf' },
              { label: 'Eigenvalue & Eigenvector', file: '/pdfs/semester-1/mathematics/Eigen.pdf' },
              { label: 'Matrices & Transpose', file: '/pdfs/semester-1/mathematics/Matrices_Transpose.pdf' },
              { label: 'Transformation', file: '/pdfs/semester-1/mathematics/Transformation.pdf' },
            ]
          },
          {
            title: '4. Analytical Geometry',
            items: [
              { label: 'Circle', file: '/pdfs/semester-1/mathematics/Circle.pdf' },
              { label: 'Ellipse & Hyperbola', file: '/pdfs/semester-1/mathematics/Ellipse_Hyperbola.pdf' },
              { label: 'Parabola', file: '/pdfs/semester-1/mathematics/Parabola.pdf' },
              { label: 'Polar Equation', file: '/pdfs/semester-1/mathematics/Polar_Equation.pdf' },
            ]
          },
          {
            title: '5. Vector and Vector Space',
            items: [
              { label: 'Exercise', file: '/pdfs/semester-1/mathematics/Vector_Exercise.pdf' },
              { label: 'Most Important Proves', file: '/pdfs/semester-1/mathematics/Vector_Proves.pdf' },
              { label: 'Vectors & Types', file: '/pdfs/semester-1/mathematics/Vectors_Types.pdf' },
            ]
          },
          {
            title: '6. Permutations and Combinations',
            items: [
              { label: 'Basic Principles Of Counting', file: '/pdfs/semester-1/mathematics/Counting.pdf' },
              { label: 'Combinations', file: '/pdfs/semester-1/mathematics/Combinations.pdf' },
              { label: 'Permutations', file: '/pdfs/semester-1/mathematics/Permutations.pdf' },
            ]
          },
        ]
      },
      '105 – Professional Communication and Ethics': {
        credits: '3 credits · 6 units',
        units: [
          { title: '1. Foundation of Professional Communication', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '2. Oral Communication', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '3. Writing Professionally', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '4. Interpersonal and Group Communication', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. Digital Communication', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. Professional Ethics', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
      '106 – Hardware Workshop': {
        credits: '1 credit · 9 units',
        units: [
          { title: '1. Introduction to Hardware (Electronic Components)', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '2. Introduction to Networking Components', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '3. Desktop and Laptop Hardware Identification and Handling', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '4. PC and Laptop Assembly', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. Basic Network Device and Deployment', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. Basic Networking Configuration', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '7. Problem Solving Techniques', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '8. Maintenance and Upgrade', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '9. Final Practical Assessment', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
    }
  },
  2: {
    name: 'Semester 2',
    subjects: {
      '151 – Discrete Structure': {
        credits: '3 credits · 7 units',
        units: [
          { title: '1. Set Theory', items: [{ label: 'Unit1 set theory', file: '/pdfs/semester-2/discrete/Set_Theory.pdf' }] },
          { title: '2. Logic and Propositional Calculus', items: [{ label: 'Definitions & Important Notes', file: '/pdfs/semester-2/discrete/Logic_Notes.pdf' }, { label: 'Exercise', file: '/pdfs/semester-2/discrete/Logic_Exercise.pdf' }] },
          { title: '3. Relations and Functions', items: [{ label: 'Definitions & Imp Notes', file: '/pdfs/semester-2/discrete/Relations_Notes.pdf' }, { label: 'Exercise (1)', file: '/pdfs/semester-2/discrete/Relations_Exercise.pdf' }] },
          { title: '4. Mathematical Reasoning and Proof Techniques', items: [{ label: 'Exercise', file: '/pdfs/semester-2/discrete/Proof_Exercise.pdf' }] },
          { title: '5. Combinatorics and Counting Principles', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. Graph Theory and Trees', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '7. Algebraic Structures', items: [{ label: 'Exercise.', file: '/pdfs/semester-2/discrete/Algebra_Exercise.pdf' }, { label: 'Important Notes & Rules', file: '/pdfs/semester-2/discrete/Algebra_Notes.pdf' }] },
        ]
      },
      '152 – Microprocessor and Computer Architecture': {
        credits: '3 credits · 9 units',
        units: [
          { title: '1. Introduction to Microprocessor', items: [{ label: 'Handwritten notes on mp', file: '/pdfs/semester-2/micro/Handwritten_MP.pdf' }, { label: 'Introduction to mp', file: '/pdfs/semester-2/micro/Intro_MP.pdf' }] },
          { title: '2. 8085 Microprocessor', items: [{ label: '1782042820365-sp02spyki3', file: '/pdfs/semester-2/micro/8085_notes.pdf' }, { label: 'Assembly Language Programming using 8085', file: '/pdfs/semester-2/micro/8085_Assembly.pdf' }, { label: 'Flags in 8085', file: '/pdfs/semester-2/micro/8085_Flags.pdf' }] },
          { title: '3. 8086 Microprocessor', items: [{ label: 'Microprocessor 8086', file: '/pdfs/semester-2/micro/8086_notes.pdf' }] },
          { title: '4. Basic Computer Architecture and Design', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. Microprogrammed Control Unit', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. Central Processing Unit', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '7. Computer Arithmetic', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '8. Input and Output Organization and Memory Organization', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '9. Pipelining', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
      '153 – OOP in Java': {
        credits: '3 credits · 8 units',
        units: [
          { title: '1. Introduction to Java and OOP Concept', items: [{ label: 'Introduction to Java', file: '/pdfs/semester-2/java/Intro_Java.pdf' }, { label: 'OOP concept', file: '/pdfs/semester-2/java/OOP_Concept.pdf' }] },
          { title: '2. Basic of Java Programming', items: [{ label: 'Control Statements', file: '/pdfs/semester-2/java/Control_Statements.pdf' }, { label: 'Java Variables', file: '/pdfs/semester-2/java/Variables.pdf' }, { label: 'Type conversion and casting', file: '/pdfs/semester-2/java/Type_Casting.pdf' }] },
          { title: '3. Class and Objects in Java', items: [{ label: 'Class and object in java', file: '/pdfs/semester-2/java/Class_Object.pdf' }, { label: 'Modifiers in java', file: '/pdfs/semester-2/java/Modifiers.pdf' }] },
          { title: '4. Inheritance and Polymorphism', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. Exception Handling and Multithreading', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. File Handling in Java', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '7. Collections and Generics', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '8. Advanced OOP Concepts in Java', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
      '154 – Mathematics II': {
        credits: '3 credits · 6 units',
        units: [
          { title: '1. Limit and Continuity', items: [{ label: 'Ex 1.2', file: '/pdfs/semester-2/maths/Ex_1.2.pdf' }, { label: 'Ex 1.3', file: '/pdfs/semester-2/maths/Ex_1.3.pdf' }, { label: 'Ex 1.4', file: '/pdfs/semester-2/maths/Ex_1.4.pdf' }, { label: 'Rules & Ex 1.1 solution', file: '/pdfs/semester-2/maths/Ex_1.1.pdf' }, { label: 'Rules and formula', file: '/pdfs/semester-2/maths/Rules_Formula.pdf' }] },
          { title: '2. Derivatives', items: [{ label: 'Ex 2.1', file: '/pdfs/semester-2/maths/Ex_2.1.pdf' }, { label: 'Ex 2.2', file: '/pdfs/semester-2/maths/Ex_2.2.pdf' }, { label: 'Ex 2.3', file: '/pdfs/semester-2/maths/Ex_2.3.pdf' }, { label: 'Ex 2.4', file: '/pdfs/semester-2/maths/Ex_2.4.pdf' }, { label: 'Exe 2.5', file: '/pdfs/semester-2/maths/Ex_2.5.pdf' }] },
          { title: '3. Applications of Derivatives', items: [{ label: 'Exe 3.1', file: '/pdfs/semester-2/maths/Ex_3.1.pdf' }, { label: 'Exe 3.2', file: '/pdfs/semester-2/maths/Ex_3.2.pdf' }, { label: 'Exe 3.3', file: '/pdfs/semester-2/maths/Ex_3.3.pdf' }] },
          { title: '4. Anti-derivative and its Applications', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. Differential Equations', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. Computational Methods', items: [{ label: 'Exe 6.1', file: '/pdfs/semester-2/maths/Ex_6.1.pdf' }, { label: 'Exercise 6.2', file: '/pdfs/semester-2/maths/Ex_6.2.pdf' }, { label: 'Exercise 6.3', file: '/pdfs/semester-2/maths/Ex_6.3.pdf' }] },
        ]
      },
      '155 – UX/UI Design': {
        credits: '3 credits · 8 units',
        units: [
          { title: '1. Introduction', items: [{ label: 'Introduction to UX UI', file: '/pdfs/semester-2/ux/Intro_UXUI.pdf' }, { label: 'Introduction', file: '/pdfs/semester-2/ux/Intro_2.pdf' }] },
          { title: '2. User Interaction Design', items: [{ label: 'User Interaction Design (1)', file: '/pdfs/semester-2/ux/UID_1.pdf' }, { label: 'USER INTERACTION DESIGN', file: '/pdfs/semester-2/ux/UID_2.pdf' }] },
          { title: '3. User Interface Design', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '4. UI Components', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '5. UI Design Considerations', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '6. Wireframing and Prototyping', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '7. Design Evaluations', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '8. Advanced Techniques: VUI and NLP based UI', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
      '156 – Principle of Management': {
        credits: '1 credit · 4 units',
        units: [
          { title: '1. Introduction to Management', items: [{ label: 'Chapter-1 (POM)', file: '/pdfs/semester-2/management/Chapter_1.pdf' }, { label: 'Intro to management', file: '/pdfs/semester-2/management/Intro.pdf' }] },
          { title: '2. Planning and Decision Making', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '3. Organizing', items: [{ label: 'PDFs coming soon', file: null }] },
          { title: '4. Leading', items: [{ label: 'PDFs coming soon', file: null }] },
        ]
      },
    }
  },
  // Semesters 3–8 (placeholders)
  3: { name: 'Semester 3', subjects: {} },
  4: { name: 'Semester 4', subjects: {} },
  5: { name: 'Semester 5', subjects: {} },
  6: { name: 'Semester 6', subjects: {} },
  7: { name: 'Semester 7', subjects: {} },
  8: { name: 'Semester 8', subjects: {} },
};