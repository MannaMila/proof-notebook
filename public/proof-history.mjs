// Dates describe the record named in the note. A dated exposition or exercise
// is labeled explicitly where a first historical proof cannot be identified.
const wiki = (article) => "https://en.wikipedia.org/wiki/" + article;
const elements = (book, number) =>
  `https://www.euclids-elements.org/elements/books/book${book}/propositions/prop${book}${number}/`;
function record(date, note, title, url) {
  return { date, note, title, url };
}
function euclid(book, number, note) {
  return record(
    "c. 300 BCE",
    note,
    `Euclid’s Elements, ${book}.${number}`,
    elements(book, number),
  );
}
const binomial = euclid(
  "II",
  4,
  "Euclid split a square into two smaller squares and two equal rectangles. Their areas give the modern binomial identity.",
);
const inverseText =
  "https://www.mathematik.uni-muenchen.de/~philip/publications/lectureNotes/philipPeter_Calc1_forInfAndStatStudents.pdf#page=29";
export const proofHistory = {
  "euclid-primes": euclid(
    "IX",
    20,
    "Euclid proved that any finite list of primes leaves another prime outside it. His construction multiplied the listed primes; this version uses a factorial.",
  ),
  "euclids-lemma": euclid(
    "VII",
    30,
    "Euclid proved that a prime dividing a product must divide one of its factors. The notebook rules out the first alternative.",
  ),
  "square-root-two": record(
    "by c. 350 BCE",
    "Aristotle’s Prior Analytics already mentions the contradiction that arises from assuming the diagonal and side of a square are commensurable. The exact discovery year is unknown.",
    "Read about the irrationality of √2",
    wiki("Square_root_of_2#Proofs_of_irrationality"),
  ),
  "consecutive-product": euclid(
    "IX",
    28,
    "Euclid proved that an odd number times an even number is even. Consecutive integers always supply one factor of each kind.",
  ),
  "euclidean-algorithm": euclid(
    "VII",
    2,
    "Euclid used repeated subtraction to find a greatest common divisor. The remainder step here condenses several subtractions into one division.",
  ),
  "triangular-numbers": record(
    "by 499 CE",
    "Āryabhaṭa recorded a rule for adding an arithmetic progression in 499 CE. Starting at 1 with common difference 1 gives this sum, centuries before Gauss.",
    "Read the Āryabhaṭīya’s rules for series",
    "https://ganita.souravkulkarni.com/aryabhatiya/content/chapter_02.html",
  ),
  "odd-squares": record(
    "by c. 100 CE",
    "Nicomachus described how successive odd borders build square numbers in Book II, chapter 9 of his Introduction to Arithmetic.",
    "See the square-number construction",
    "https://geometor.github.io/nicomachus/introductio_arithmetica/book_02/ch_09/",
  ),
  "sum-of-squares": record(
    "by 212 BCE",
    "In On Spirals, proposition 10, Archimedes proved a geometric result equivalent to the sum-of-squares formula. The notebook gives an induction proof.",
    "Read about square pyramidal numbers",
    wiki("Square_pyramidal_number"),
  ),
  "geometric-series": euclid(
    "IX",
    35,
    "Euclid proved a sum rule for numbers in continued proportion. Here it is written in powers of a real ratio and still makes sense when the ratio is one.",
  ),
  pigeonhole: record(
    "1624 proof",
    "A 1622 text mentioned the hair-count example. The 1624 Récréation mathématique explained the counting argument, more than two centuries before Dirichlet.",
    "Read the early argument and its history",
    "https://backoffice.biblio.ugent.be/download/4115264/4115265",
  ),
  "difference-squares": euclid(
    "II",
    5,
    "Euclid’s rectangle construction gives the geometric form of (a−b)(a+b) = a²−b².",
  ),
  "binomial-square": binomial,
  "sophie-germain": record(
    "1742 special case",
    "Euler’s 1742 letter to Goldbach factors the special case 1 + 4x⁴. The first proof year of the general identity is uncertain, as is its attribution to Germain.",
    "Read about the factorization and its attribution",
    wiki("Sophie_Germain%27s_identity"),
  ),
  vieta: record(
    "1615 publication",
    "Viète’s posthumously published work connected roots with coefficients. In this quadratic, the sum controls the linear term and the product controls the constant term.",
    "Explore Viète’s formulas",
    wiki("Vieta%27s_formulas"),
  ),
  discriminant: record(
    "c. 820 CE",
    "Al-Khwārizmī used a geometric proof of completing the square to solve quadratics. Babylonian procedures for completing squares are much older.",
    "See al-Khwārizmī’s geometric proof",
    "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/",
  ),
  "am-gm": euclid(
    "II",
    5,
    "Euclid’s area identity gives the two-number inequality: the square on half the sum exceeds the rectangle of the two numbers by the square on half their difference.",
  ),
  "cauchy-schwarz": record(
    "1821",
    "Cauchy published the finite-sum inequality in his Cours d’analyse. Taking two terms gives exactly the plane case shown here.",
    "Read about the Cauchy–Schwarz inequality",
    "https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality",
  ),
  "triangle-inequality": euclid(
    "I",
    20,
    "Euclid proved the geometric triangle inequality for side lengths. Its real-line form uses absolute values and also allows equality.",
  ),
  bernoulli: record(
    "by 1670",
    "Isaac Barrow included the inequality in his 1670 Lectiones geometricae. Jacob Bernoulli published it in 1689.",
    "Read about Bernoulli’s inequality",
    wiki("Bernoulli%27s_inequality"),
  ),
  midpoint: euclid(
    "I",
    10,
    "Euclid constructed the midpoint of a line segment. The real-number proof expresses that construction as the arithmetic mean of the endpoints.",
  ),
  cantor: record(
    "1891",
    "Cantor presented diagonalization in 1891. His argument used two-valued functions, which describe subsets through their membership indicators.",
    "Read Cantor’s original argument",
    "https://onepagepapers.com/cantor-diagonal/read/",
  ),
  "de-morgan": record(
    "1847 publication",
    "De Morgan’s Formal Logic appeared in 1847. The logical duality has older antecedents; here it is applied to membership in two sets.",
    "Explore De Morgan’s laws",
    wiki("De_Morgan%27s_laws"),
  ),
  "distributive-sets": record(
    "1847 precursor",
    "Boole used a distributive law for classes in The Mathematical Analysis of Logic. His class addition had a narrower meaning than modern union.",
    "Read about the algebra of classes",
    "https://plato.stanford.edu/entries/algebra-logic-tradition/",
  ),
  "left-inverse": record(
    "2025 exposition",
    "A first proof year is unknown. Peter Philip’s 2025 lecture notes prove the connection in Theorem 2.12: applying a left inverse recovers the original input.",
    "Read the proof in Calculus I, §2.1",
    inverseText,
  ),
  "unique-inverse": record(
    "1945 general proof",
    "Eilenberg and Mac Lane proved that a left inverse equals a right inverse whenever both exist, even in an abstract category. Their argument specializes to these functions.",
    "Read the inverse argument on page 239 of the original paper",
    "https://people.math.osu.edu/cogdell.1/6112-Eilenberg%26MacLane-www.pdf#page=10",
  ),
  "pythagorean-triples": euclid(
    "X",
    29,
    "The lemma preceding X.29 gives a construction of integer right triangles. Its modern algebraic form uses m²−n², 2mn, and m²+n².",
  ),
  parallelogram: record(
    "by c. 340 CE",
    "The parallelogram law is equivalent to the triangle median identity recorded in Pappus’s Collection, VII.122. A diagonal divides the parallelogram into two triangles.",
    "See how the parallelogram and median formulas are related",
    wiki("Apollonius's_theorem"),
  ),
  thales: euclid(
    "III",
    31,
    "Euclid recorded a proof that an angle in a semicircle is right. The earlier attribution to Thales has no secure proof year.",
  ),
  "rational-circle": record(
    "c. 300 BCE precursor",
    "Euclid’s construction of Pythagorean triples gives the algebraic ancestor of these fractions. Dividing each leg by the hypotenuse gives a rational point on the unit circle.",
    "Explore rational points and their connection to triples",
    "https://pi.math.cornell.edu/~dmehrle/notes/old/alggeo/02UnitCircleExample.pdf",
  ),
  apollonius: record(
    "by c. 340 CE",
    "Pappus’s Collection, VII.122, preserves the median identity. Its traditional attribution to Apollonius is earlier than this surviving account.",
    "Read about Apollonius’s theorem",
    wiki("Apollonius's_theorem"),
  ),
  0: euclid(
    "IX",
    21,
    "Euclid proved that adding any number of even numbers gives an even sum. This example treats two integers.",
  ),
  1: euclid(
    "IX",
    29,
    "Euclid proved that an odd number times an odd number is odd. Taking the two factors equal gives the square case.",
  ),
  2: record(
    "3rd century BCE",
    "Chrysippus’s Stoic logic included the rule now called modus ponens. This exercise applies that rule twice to chain the implications.",
    "Read about the five Stoic inference forms",
    "https://plato.stanford.edu/entries/stoicism/#Logi",
  ),
  3: record(
    "1872 exposition",
    "Dedekind explicitly listed transitivity among the familiar properties of rational order in 1872. This exercise applies it to integers and allows equality in the second comparison.",
    "Read Dedekind’s account of ordered numbers",
    "https://sgslogic.net/t20/courses/math140/dedekind-book.pdf#page=8",
  ),
  4: record(
    "1888 induction proof",
    "Addition was known to commute long before 1888. In theorem 140, Dedekind proved it by induction from his construction of the natural numbers.",
    "Read Dedekind’s theorem 140",
    "https://sgslogic.net/t20/courses/math140/dedekind-book.pdf#page=54",
  ),
  5: record(
    "2026 exercise",
    "This 2026 exercise illustrates an existential witness: for any rational x, choose y = x + 1.",
    "Learn about existential quantification",
    wiki("Existential_quantification"),
  ),
  6: binomial,
};
export function datedTitle(id, name) {
  return proofHistory[id].date + " · " + name;
}
