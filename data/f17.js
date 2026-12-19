/*
 * Foundations Ch 17 — Security
 */
QuizBank.register({
  id: "f17",
  title: "Foundations Ch 17 — Security",
  pdfOffset: 416,
  questions: [
    {
      id: "F17-01",
      section: "17.1 Introduction",
      q: "Which of the following are the three security goals discussed in the textbook?",
      options: [
        { t: "Confidentiality", c: true, p: 418, e: "Keeping information secret from unauthorized access is the first security goal." },
        { t: "Integrity", c: true, p: 418, e: "Changes to information should be made only by authorized users and mechanisms." },
        { t: "Availability", c: true, p: 418, e: "Information must be available to authorized users and applications; unavailable information is useless." },
        { t: "Nonrepudiation", c: false, p: 420, e: "Nonrepudiation is one of the five security services, not one of the three goals." },
        { t: "Access control", c: false, p: 420, e: "Access control is a security service used to achieve the goals, not a goal itself." }
      ]
    },
    {
      id: "F17-02",
      section: "17.1 Introduction",
      q: "For security attacks, which of the following is **NOT** true?",
      options: [
        { t: "A replaying attack uses several strategies to slow down or totally interrupt the service of a system.", c: true, p: 420, e: "NOT true (select it): slowing down or interrupting a service describes denial of service. Replaying means obtaining a copy of a message and sending it again later." },
        { t: "Snooping refers to unauthorized access to, or interception of, data.", c: false, p: 419, e: "True: this is the book's definition of snooping, a threat to confidentiality." },
        { t: "Masquerading (spoofing) happens when the attacker impersonates somebody else.", c: false, p: 419, e: "True: e.g. stealing a bank card and PIN and pretending to be the customer." },
        { t: "A modification attack modifies the information to make it beneficial to the attacker.", c: false, p: 419, e: "True: e.g. intercepting a bank request and changing the type of transaction." },
        { t: "Repudiation is performed by one of the two parties, the sender or the receiver, who later denies it.", c: false, p: 420, e: "True: the sender may deny sending or the recipient may deny receiving the message." }
      ]
    },
    {
      id: "F17-03",
      section: "17.1 Introduction",
      q: "Which of the following attacks threaten **confidentiality**?",
      options: [
        { t: "Snooping", c: true, p: 419, e: "Unauthorized access to or interception of data threatens confidentiality." },
        { t: "Traffic analysis", c: true, p: 419, e: "Monitoring traffic (e.g. learning email addresses or request/response pairs) threatens confidentiality." },
        { t: "Masquerading", c: false, p: 419, e: "Masquerading (spoofing) is listed as a threat to integrity." },
        { t: "Replaying", c: false, p: 419, e: "Replaying is listed as a threat to integrity." },
        { t: "Denial of service", c: false, p: 420, e: "Denial of service is the attack that threatens availability." }
      ]
    },
    {
      id: "F17-04",
      section: "17.1 Introduction",
      q: "Which of the following attacks are classified in the textbook as threats to **integrity**?",
      options: [
        { t: "Modification", c: true, p: 419, e: "The attacker changes the information for their own benefit: a threat to integrity." },
        { t: "Masquerading", c: true, p: 419, e: "Impersonating somebody else is listed under attacks threatening integrity." },
        { t: "Replaying", c: true, p: 419, e: "Resending a copied message is listed under attacks threatening integrity (repudiation is the fourth one)." },
        { t: "Snooping", c: false, p: 419, e: "Snooping threatens confidentiality." },
        { t: "Denial of service", c: false, p: 420, e: "Denial of service threatens availability." }
      ]
    },
    {
      id: "F17-05",
      section: "17.1 Introduction",
      q: "A customer sends the bank a request to pay a third party. The third party intercepts a copy of the request and sends it to the bank again the next day to receive a second payment. Which of the following statements are true?",
      options: [
        { t: "This is a replaying attack.", c: true, p: 419, e: "Obtaining a copy of a message and sending it again later is exactly the book's replaying example." },
        { t: "The attack threatens the integrity goal.", c: true, p: 419, e: "In Figure 17.2 replaying is one of the four attacks threatening integrity." },
        { t: "The data integrity service is designed to protect against this kind of attack.", c: true, p: 420, e: "Data integrity protects data from modification, insertion, deletion and replaying." },
        { t: "This is a denial-of-service attack that threatens availability.", c: false, p: 420, e: "DoS slows down or interrupts a service; here the service works, but a message is resent." },
        { t: "Encrypting the request alone prevents the attack because the third party cannot read it.", c: false, p: 432, e: "Replay only resends the captured copy; it does not need to read it. A time factor (e.g. a timestamp) is needed to distinguish a copy from the original." }
      ]
    },
    {
      id: "F17-06",
      section: "17.1 Introduction",
      q: "Which of the following statements about security attacks are **NOT** true?",
      options: [
        { t: "Traffic analysis can reveal the email addresses of the sender and recipient even if the contents are hidden.", c: false, p: 419, e: "True (do not select): finding addresses or request/response pairs is traffic analysis." },
        { t: "A denial-of-service attacker may make a system so busy that it collapses.", c: false, p: 420, e: "True (do not select): this is one of the DoS strategies in the book." },
        { t: "Repudiation is performed by an outside intruder who is neither the sender nor the recipient.", c: true, p: 420, e: "NOT true (select it): repudiation is performed by one of the two communicating parties." },
        { t: "Stealing a customer's bank card and PIN and pretending to be that customer is masquerading.", c: false, p: 419, e: "True (do not select): this is the book's spoofing example." },
        { t: "Modification is a threat to confidentiality rather than to integrity.", c: true, p: 419, e: "NOT true (select it): modification is a threat to integrity." }
      ]
    },
    {
      id: "F17-07",
      section: "17.1 Introduction",
      q: "A person buys a product and pays electronically, but the manufacturer later denies having received the payment and asks to be paid again. Which of the following statements are true?",
      options: [
        { t: "This is a repudiation attack by the recipient.", c: true, p: 420, e: "The recipient of the payment denies receiving it: the book's example of denial by the recipient." },
        { t: "In the book's taxonomy, this attack threatens integrity.", c: true, p: 419, e: "Repudiation is grouped with modification, masquerading and replaying as threats to integrity." },
        { t: "Nonrepudiation with proof of delivery can protect the buyer.", c: true, p: 420, e: "With proof of delivery, the sender of data can later prove that the data was delivered to the intended recipient." },
        { t: "Nonrepudiation with proof of origin is what protects the buyer here.", c: false, p: 420, e: "Proof of origin lets the recipient prove the sender's identity; here the sender (buyer) must prove delivery." },
        { t: "This is a traffic analysis attack.", c: false, p: 419, e: "Traffic analysis is passive monitoring of traffic by an intruder, a threat to confidentiality." }
      ]
    },
    {
      id: "F17-08",
      section: "17.1 Introduction",
      q: "Which of the following are among the five common security services shown in the textbook?",
      options: [
        { t: "Data confidentiality", c: true, p: 420, e: "Protects data from snooping and traffic analysis." },
        { t: "Data integrity", c: true, p: 420, e: "Protects data from modification, insertion, deletion and replaying." },
        { t: "Authentication", c: true, p: 420, e: "Identifies the party at the other end (peer entity authentication) and the data source (data origin authentication)." },
        { t: "Nonrepudiation", c: true, p: 420, e: "Protects against repudiation by either the sender or the recipient." },
        { t: "Access control", c: true, p: 420, e: "Protects against unauthorized access (reading, writing, modifying, executing programs, ...)." }
      ]
    },
    {
      id: "F17-09",
      section: "17.1 Introduction",
      q: "Which of the following statements about security services are true?",
      options: [
        { t: "Data confidentiality is designed to protect data from snooping and traffic analysis.", c: true, p: 420, e: "Stated directly in the description of the data confidentiality service." },
        { t: "Data integrity is designed to protect data from modification, insertion, deletion and replaying.", c: true, p: 420, e: "It may protect the whole message or part of the message." },
        { t: "In nonrepudiation with proof of origin, the sender can later prove that the data was delivered.", c: false, p: 420, e: "Swapped: proof of origin lets the recipient prove the sender's identity; proof of delivery lets the sender prove delivery." },
        { t: "In access control, 'access' means only reading the data.", c: false, p: 420, e: "The term is very broad: reading, writing, modifying, executing programs, and so on." },
        { t: "Authentication is the service designed to prevent denial-of-service attacks.", c: false, p: 420, e: "Authentication identifies the party at the other end or the data origin; it is not a DoS defense." }
      ]
    },
    {
      id: "F17-10",
      section: "17.1 Introduction",
      q: "Which of the following are examples of **steganography** rather than cryptography?",
      options: [
        { t: "Inserting secret bits into a digitized image during the digitization process", c: true, p: 421, e: "Hiding binary information inside text, image, audio or video data is modern steganography." },
        { t: "A null cipher, where the first letter of each word of an innocent message spells the secret", c: true, p: 421, e: "The secret message is hidden inside a covering message: steganography." },
        { t: "Microdots placed in a cover letter in place of regular periods", c: true, p: 421, e: "The message itself is concealed (covered), not enciphered." },
        { t: "Writing a message between the lines with invisible ink such as onion juice", c: true, p: 421, e: "Invisible ink conceals the existence of the message: steganography." },
        { t: "Replacing each letter with a symbol agreed upon in advance", c: false, p: 423, e: "This conceals the contents by substitution: a (substitution) cipher, i.e. cryptography." }
      ]
    },
    {
      id: "F17-11",
      section: "17.2 Symmetric-Key Cryptography",
      q: "Which of the following statements about symmetric-key cryptography are true?",
      options: [
        { t: "Alice and Bob can use the same secret key for communication in both directions.", c: true, p: 422, e: "This is why the method is called symmetric." },
        { t: "According to Kerckhoff's principle, the adversary is assumed to know the algorithm; only the key is kept secret.", c: true, p: 422, e: "Only the key should be secret, so a secure channel for exchanging the key is needed." },
        { t: "The encryption and decryption algorithms are inverses of each other.", c: true, p: 422, e: "E_K(P) creates C and D_K(C) recovers P with the same key K." },
        { t: "The secret key can be exchanged face to face, through a trusted third party, or by using asymmetric-key ciphers.", c: true, p: 422, e: "The book lists these three ways of establishing the shared secret key." },
        { t: "The security of the system depends mainly on keeping the encryption algorithm secret.", c: false, p: 422, e: "Contradicts Kerckhoff's principle: assume the algorithm is known." }
      ]
    },
    {
      id: "F17-12",
      section: "17.2 Symmetric-Key Cryptography",
      q: "A group of 50 people want every pair of them to be able to communicate secretly. Which of the following statements are true?",
      options: [
        { t: "With symmetric-key cryptography, 1225 secret keys are needed.", c: true, p: 423, e: "n(n − 1)/2 = 50 × 49 / 2 = 1225." },
        { t: "With symmetric-key cryptography, each person must keep 49 secret keys.", c: true, p: 423, e: "Each person needs (n − 1) = 49 keys, one for each other member." },
        { t: "With asymmetric-key cryptography, only 50 personal tokens (key pairs) are needed.", c: true, p: 428, e: "Asymmetric-key cryptography needs only n tokens: each person creates their own private/public key pair." },
        { t: "With a KDC, each person needs only one long-term secret key shared with the KDC (50 keys in total).", c: true, p: 438, e: "Each member establishes one shared secret key with the KDC; session keys are created on demand." },
        { t: "With symmetric-key cryptography, 2450 keys are needed because each direction needs its own key.", c: false, p: 423, e: "50 × 49 = 2450 counts each pair twice; the key between A and B is used in both directions, so divide by 2." }
      ]
    },
    {
      id: "F17-13",
      section: "17.2 Symmetric-Key Cryptography",
      q: "Using an additive (shift / Caesar) cipher with key = 3 on lowercase letters a–z, which of the following plaintext → ciphertext pairs are correct?",
      options: [
        { t: "attack → dwwdfn", c: true, p: 423, e: "a→d, t→w, t→w, a→d, c→f, k→n (each letter shifted 3 down)." },
        { t: "hello → khoor", c: true, p: 423, e: "h→k, e→h, l→o, l→o, o→r." },
        { t: "cipher → fltkhu", c: false, p: 423, e: "p + 3 = s, so the correct ciphertext is flskhu." },
        { t: "zebra → wbyox", c: false, p: 423, e: "That shifts 3 up (decryption direction). With wrap-around, encryption gives cheud." },
        { t: "xyz → yza", c: false, p: 423, e: "That is a shift of 1. With key 3 and wrap-around: x→a, y→b, z→c, giving abc." }
      ]
    },
    {
      id: "F17-14",
      section: "17.2 Symmetric-Key Cryptography",
      q: "The ciphertext 'pbzchgre' was produced by a shift cipher with key = 13. Which of the following statements are true?",
      options: [
        { t: "The plaintext is 'computer'.", c: true, p: 423, e: "Shift each letter 13 up: p→c, b→o, z→m, c→p, h→u, g→t, r→e, e→r gives 'computer'." },
        { t: "With key 13, encryption and decryption give the same result, because shifting 13 down equals shifting 13 up mod 26.", c: true, p: 423, e: "26 − 13 = 13, so the shift-13 cipher is its own inverse." },
        { t: "An intruder can find the key by brute force, because there are only 26 possible keys.", c: true, p: 423, e: "The key can only be between 0 and 25." },
        { t: "The plaintext is 'bnlotsdq'.", c: false, p: 423, e: "'bnlotsdq' is 'computer' shifted 1 up, not the decryption of the ciphertext." },
        { t: "A shift cipher is a kind of transposition cipher.", c: false, p: 424, e: "A shift cipher substitutes symbols; a transposition cipher only reorders them." }
      ]
    },
    {
      id: "F17-15",
      section: "17.2 Symmetric-Key Cryptography",
      q: "Which of the following statements about the shift (Caesar) cipher are true?",
      options: [
        { t: "For the 26 lowercase letters, the key can only be between 0 and 25, so brute force is easy.", c: true, p: 423, e: "An intruder can try all possible keys and pick the plaintext that makes sense." },
        { t: "If the text is long, the key can be found by frequency analysis of letters such as 'e'.", c: true, p: 424, e: "The most frequent ciphertext letter is likely 'e', which reveals the key." },
        { t: "Julius Caesar used a key of 3.", c: true, p: 423, e: "Stated in the textbook." },
        { t: "Changing a single plaintext character changes at most one character of the ciphertext.", c: true, p: 423, e: "Each character is enciphered independently (character by character)." },
        { t: "All of the above", c: true, p: 423, e: "All four statements are true." }
      ]
    },
    {
      id: "F17-16",
      section: "17.2 Symmetric-Key Cryptography",
      q: "A long English text was encrypted with a shift cipher. In the ciphertext, the most frequent letter is 'x'. Assuming 'x' stands for 'e', what is the key (a = 0, …, z = 25)?",
      options: [
        { t: "19", c: true, p: 424, e: "x = 23, e = 4; key = (23 − 4) mod 26 = 19." },
        { t: "23", c: false, p: 424, e: "23 is the value of 'x' itself, not the shift." },
        { t: "4", c: false, p: 424, e: "4 is the value of 'e'." },
        { t: "7", c: false, p: 424, e: "Shifting e by 7 gives l, not x." },
        { t: "3", c: false, p: 423, e: "Caesar's own key; e + 3 = h, not x." }
      ]
    },
    {
      id: "F17-17",
      section: "17.2 Symmetric-Key Cryptography",
      q: "A transposition cipher splits the text into blocks of 5 (padding with bogus 'z') and uses the permutation key below: ciphertext position i takes the plaintext character at the position shown under i (as in the book's example). Which statements about encrypting 'meetmeatnoon' are true?",
      code: "ciphertext position:  1 2 3 4 5\nplaintext position:   3 1 4 5 2",
      options: [
        { t: "The ciphertext is 'emtmetenoazozzn'.", c: true, p: 424, e: "Padded: meetm eatno onzzz. Block chars (3,1,4,5,2): emtme, tenoa, zozzn." },
        { t: "Three bogus characters must be added.", c: true, p: 424, e: "12 characters → padded to 15 (three blocks of 5), so 3 z's." },
        { t: "The ciphertext is 'emmetaoetnnzozz'.", c: false, p: 424, e: "This results from applying the inverse permutation (the decryption direction)." },
        { t: "The ciphertext has different letter frequencies from the plaintext, so frequency attacks fail.", c: false, p: 424, e: "A transposition cipher preserves character frequencies, so frequency attacks still apply." },
        { t: "The cipher replaces each letter with another letter.", c: false, p: 424, e: "That is substitution; transposition only reorders symbols." }
      ]
    },
    {
      id: "F17-18",
      section: "17.2 Symmetric-Key Cryptography",
      q: "A transposition cipher with block size 4 uses the key (4 3 2 1), i.e. it reverses each block of 4 characters. Bob receives 'teemadtazznw'. Which statements are true?",
      options: [
        { t: "The plaintext is 'meetatdawn' followed by two bogus z's.", c: true, p: 424, e: "Blocks teem|adta|zznw reversed: meet|atda|wnzz → 'meetatdawnzz' = 'meet at dawn' + zz." },
        { t: "Decryption uses the same reversal, because this permutation is its own inverse.", c: true, p: 424, e: "Reversing a block twice gives back the original block." },
        { t: "The plaintext is 'wnzzatdameet'.", c: false, p: 424, e: "That reverses the whole string instead of each 4-character block." },
        { t: "A frequency attack is impossible against transposition ciphers.", c: false, p: 424, e: "Transposition preserves character frequencies, so the frequency attack can be used." },
        { t: "The key is a table of 26 letter replacements.", c: false, p: 424, e: "The key of a transposition cipher is a permutation of positions within a block." }
      ]
    },
    {
      id: "F17-19",
      section: "17.2 Symmetric-Key Cryptography",
      q: "Which of the following statements about modern symmetric-key ciphers (DES and AES) are true?",
      options: [
        { t: "DES encrypts 64-bit blocks using a 56-bit key.", c: true, p: 425, e: "DES takes a 64-bit plaintext and creates a 64-bit ciphertext with a 56-bit cipher key." },
        { t: "AES uses a 128-bit block with a 128-, 192- or 256-bit key.", c: true, p: 426, e: "NIST required a 128-bit block size and three key sizes: 128, 192 and 256 bits." },
        { t: "Modern ciphers are bit-oriented rather than character-oriented.", c: true, p: 425, e: "Plaintext, ciphertext and key are strings of bits." },
        { t: "AES always uses 16 rounds regardless of key size.", c: false, p: 426, e: "AES uses 10, 12 or 14 rounds (for 128-, 192-, 256-bit keys)." },
        { t: "DES was criticized because its 128-bit key made it too slow.", c: false, p: 425, e: "The criticism was its SMALL key length (only 56 bits), making brute force feasible." }
      ]
    },
    {
      id: "F17-20",
      section: "17.2 Symmetric-Key Cryptography",
      q: "How many keys must an attacker try in the worst case in a brute-force (exhaustive key search) attack? Which of the following are correct?",
      options: [
        { t: "DES: 2^56 ≈ 7.2 × 10^16 keys", c: true, p: 425, e: "56-bit key → 2^56 = 72,057,594,037,927,936 keys." },
        { t: "AES with a 128-bit key: 2^128 keys", c: true, p: 426, e: "Each extra key bit doubles the key space; 128 bits → 2^128 ≈ 3.4 × 10^38." },
        { t: "Shift cipher on a–z: 26 keys (0 to 25)", c: true, p: 423, e: "The key can only be between 0 and 25." },
        { t: "AES with a 256-bit key: 2^128 keys", c: false, p: 426, e: "A 256-bit key gives 2^256 keys; the block size (128 bits) does not determine the key space." },
        { t: "The minimum AES key is 64 bits longer than the DES key.", c: false, p: 426, e: "128 − 56 = 72 bits longer, so the key space is 2^72 times larger." }
      ]
    },
    {
      id: "F17-21",
      section: "17.2.3 Asymmetric-Key Cryptography",
      q: "Which of the following statements about asymmetric-key cryptography are true?",
      options: [
        { t: "Bob (the recipient) creates both a private key and a public key and distributes the public key.", c: true, p: 426, e: "The burden of providing security falls mostly on the recipient." },
        { t: "The public-key distribution channel need not provide secrecy, but must provide authentication and integrity.", c: true, p: 426, e: "Eve must not be able to advertise her own public key pretending it is Bob's." },
        { t: "To communicate with n people, Alice needs a ring of n public keys.", c: true, p: 427, e: "One public key for each person in the community." },
        { t: "Plaintext and ciphertext are treated as (long) integers.", c: true, p: 427, e: "The message must be encoded as an integer (or set of integers) before encryption." },
        { t: "Alice and Bob can use the same pair of keys for two-way communication.", c: false, p: 427, e: "Each individual must create their own key pair; to reply, Alice needs her own keys." }
      ]
    },
    {
      id: "F17-22",
      section: "17.2.3 Asymmetric-Key Cryptography",
      q: "In RSA, Bob's public key is (n = 33, e = 3) and his private key is d = 7. What ciphertext C does Alice send for the plaintext P = 4?",
      options: [
        { t: "31", c: true, p: 428, e: "C = P^e mod n = 4^3 mod 33 = 64 mod 33 = 31. Check: 31^7 mod 33 = 4." },
        { t: "64", c: false, p: 428, e: "64 = 4^3 but the result must be reduced mod 33." },
        { t: "4", c: false, p: 428, e: "4 is the plaintext; it would be the ciphertext only if e = 1." },
        { t: "12", c: false, p: 428, e: "12 = 4 × 3 (multiplying instead of exponentiating)." },
        { t: "26", c: false, p: 428, e: "26 = 5^3 mod 33, the ciphertext for P = 5, not 4." }
      ]
    },
    {
      id: "F17-23",
      section: "17.2.3 Asymmetric-Key Cryptography",
      q: "In RSA with n = p × q, a valid pair of exponents satisfies e × d ≡ 1 mod (p − 1)(q − 1) (the textbook leaves this process out of scope). Which (n, e, d) triples are valid?",
      options: [
        { t: "n = 77, e = 13, d = 37", c: true, p: 428, e: "77 = 7 × 11, (6)(10) = 60, 13 × 37 = 481 = 8 × 60 + 1. This is the book's Example 17.3." },
        { t: "n = 33, e = 7, d = 3", c: true, p: 428, e: "33 = 3 × 11, (2)(10) = 20, 7 × 3 = 21 ≡ 1 mod 20." },
        { t: "n = 55, e = 3, d = 27", c: true, p: 428, e: "55 = 5 × 11, (4)(10) = 40, 3 × 27 = 81 = 2 × 40 + 1." },
        { t: "n = 15, e = 3, d = 11", c: true, p: 428, e: "15 = 3 × 5, (2)(4) = 8, 3 × 11 = 33 = 4 × 8 + 1." },
        { t: "n = 33, e = 3, d = 5", c: false, p: 428, e: "3 × 5 = 15 ≢ 1 mod 20; the correct d for e = 3 is 7 (21 ≡ 1)." }
      ]
    },
    {
      id: "F17-24",
      section: "17.2.3 Asymmetric-Key Cryptography",
      q: "Which of the following statements about the RSA algorithm are true?",
      options: [
        { t: "Bob's public key is (n, e) and his private key is d.", c: true, p: 428, e: "As defined in the textbook." },
        { t: "The modulus n is the product of two primes p and q chosen by Bob.", c: true, p: 428, e: "n = p × q, e.g. 7 × 11 = 77 in Example 17.3." },
        { t: "Encryption is C = P^e mod n and decryption is P = C^d mod n.", c: true, p: 428, e: "These are the RSA encryption and decryption functions." },
        { t: "With public key (n = 15, e = 3), the plaintext 2 encrypts to 8.", c: true, p: 428, e: "2^3 mod 15 = 8." },
        { t: "With private key d = 11 and n = 15, the ciphertext 8 decrypts to 2.", c: true, p: 428, e: "8^11 mod 15 = 2 (verified)." }
      ]
    },
    {
      id: "F17-25",
      section: "17.3 Comparison of Methods",
      q: "Which of the following statements comparing symmetric-key and asymmetric-key cryptography are true?",
      options: [
        { t: "Symmetric-key cryptography is based on sharing secrecy; asymmetric-key cryptography is based on personal secrecy.", c: true, p: 428, e: "In symmetric-key the token is shared; in asymmetric-key each party creates its own token." },
        { t: "In symmetric-key ciphers symbols are permuted or substituted; in asymmetric-key ciphers numbers are manipulated.", c: true, p: 429, e: "Stated as a highlighted point in Section 17.3." },
        { t: "Symmetric-key cryptography is more efficient for enciphering large messages.", c: true, p: 437, e: "That is why symmetric keys (e.g. session keys) are still needed." },
        { t: "For a bank's 1 million customers to send it secret messages, asymmetric-key cryptography needs only one token (the bank's key pair).", c: true, p: 428, e: "Symmetric would need one million shared tokens; asymmetric needs only the bank's own." },
        { t: "Asymmetric-key cryptography makes symmetric-key cryptography unnecessary.", c: false, p: 428, e: "The two will continue to exist in parallel; they complement each other." }
      ]
    },
    {
      id: "F17-26",
      section: "17.4 Other Security Services",
      q: "Which of the following statements about message integrity and message digests are true?",
      options: [
        { t: "To check integrity, the hash function is run again and the new digest is compared with the previous one.", c: true, p: 430, e: "If both digests are the same, the message has not been changed (Figure 17.9)." },
        { t: "The message digest itself needs to be safe from change.", c: true, p: 429, e: "Highlighted point: the digest can be sent separately, so it must be protected." },
        { t: "The message and its digest must be physically linked, like a document and a fingerprint.", c: false, p: 429, e: "Unlike document/fingerprint, the message and digest can be unlinked and sent separately." },
        { t: "A message digest alone proves that the message was sent by Alice.", c: false, p: 430, e: "A digest (MDC) guarantees integrity but does not authenticate the sender; a MAC is needed." },
        { t: "The original message can be recovered from its digest by running the hash function backward.", c: false, p: 429, e: "The digest is a compressed image (fingerprint) of the message; a cryptographic hash is not reversible." }
      ]
    },
    {
      id: "F17-27",
      section: "17.4 Other Security Services",
      q: "A toy (unrealistic) hash function: the digest starts at 0 and, for each character (A = 0, …, Z = 25), the character's value is added modulo 26. What is the digest of 'WORLD'?",
      options: [
        { t: "15", c: true, p: 429, e: "W=22, O=14, R=17, L=11, D=3; sum = 67; 67 mod 26 = 15 (letter P)." },
        { t: "67", c: false, p: 429, e: "The sum must be reduced modulo 26." },
        { t: "11", c: false, p: 429, e: "11 is the value of L only." },
        { t: "21", c: false, p: 429, e: "21 is the digest of 'HELLO' (7+4+11+11+14 = 47 ≡ 21)." },
        { t: "16", c: false, p: 429, e: "Off by one; 67 − 2 × 26 = 15. (Note also 'ABC' and 'CAB' both give 3, so this toy hash cannot detect reordering.)" }
      ]
    },
    {
      id: "F17-28",
      section: "17.4 Other Security Services",
      q: "Which of the following statements about a message authentication code (MAC) are true?",
      options: [
        { t: "A MAC differs from an MDC because it includes a secret shared by Alice and Bob, such as a secret key.", c: true, p: 430, e: "Eve does not have the key, so she cannot create the same MAC." },
        { t: "The message and the MAC can both be sent over the same insecure channel.", c: true, p: 430, e: "No second channel is needed; Eve can read the message but cannot forge a valid MAC." },
        { t: "A MAC is just another name for a modification detection code (MDC).", c: false, p: 430, e: "An MDC only detects modification; a MAC also authenticates the data origin." },
        { t: "A MAC provides nonrepudiation, because only Alice can compute it.", c: false, p: 433, e: "Bob shares the same key and could compute the same MAC; nonrepudiation needs a digital signature (public-key system)." },
        { t: "After seeing one message and its MAC, Eve can compute a valid MAC for a forged message.", c: false, p: 430, e: "Eve lacks the secret key, so she cannot create the MAC for a new message." }
      ]
    },
    {
      id: "F17-29",
      section: "17.4 Other Security Services",
      q: "Alice wants to send Bob a message that is both encrypted (asymmetric-key) and digitally signed. Which of the following key uses are correct?",
      options: [
        { t: "Alice encrypts with Bob's public key.", c: true, p: 433, e: "A cryptosystem for confidentiality uses the recipient's keys: the sender encrypts with the recipient's public key." },
        { t: "Bob decrypts with Bob's private key.", c: true, p: 426, e: "The padlock locked with Bob's public key can be unlocked only with Bob's private key." },
        { t: "Alice signs with Alice's public key.", c: false, p: 432, e: "If Alice signed with her public key, anyone could forge her signature; she signs with her private key." },
        { t: "Bob verifies the signature with Bob's private key.", c: false, p: 433, e: "A digital signature uses the sender's keys; Bob verifies with Alice's public key." },
        { t: "Bob verifies the signature with Alice's public key.", c: true, p: 433, e: "The verifier uses the signer's public key." }
      ]
    },
    {
      id: "F17-30",
      section: "17.4 Other Security Services",
      q: "Which of the following statements about digital signatures are true?",
      options: [
        { t: "The signer signs with their own private key.", c: true, p: 433, e: "No one else has the private key, just as no one else has a person's handwritten signature." },
        { t: "Anyone who has the signer's public key can verify the signature.", c: true, p: 432, e: "Everyone has access to Alice's public key, so anyone (including Bob) can verify." },
        { t: "Confidentiality uses the recipient's key pair, while a digital signature uses the sender's key pair.", c: true, p: 433, e: "Highlighted rule in the textbook." },
        { t: "Usually the digest of the message is signed, because asymmetric-key schemes are inefficient for long messages.", c: true, p: 433, e: "The digest is much shorter than the message (Figure 17.12)." },
        { t: "A shared symmetric secret key is the preferred way to sign and verify signatures.", c: false, p: 432, e: "A secret key is known only to two parties, leads to a vicious circle, and lets Bob forge Alice's signature." }
      ]
    },
    {
      id: "F17-31",
      section: "17.4 Other Security Services",
      q: "Which security services can a digital signature provide by itself?",
      options: [
        { t: "Message authentication (data-origin authentication)", c: true, p: 434, e: "Alice's public key cannot verify a signature made with Eve's private key." },
        { t: "Message integrity", c: true, p: 434, e: "The same signature cannot be obtained if the message is changed." },
        { t: "Nonrepudiation", c: true, p: 434, e: "Provided with the help of a trusted third party that archives the message." },
        { t: "Confidentiality", c: false, p: 434, e: "A digital signature does not provide confidentiality; the message and signature must be encrypted for that." },
        { t: "Availability", c: false, p: 434, e: "Not one of the services a digital signature provides; availability is threatened by DoS." }
      ]
    },
    {
      id: "F17-32",
      section: "17.4 Other Security Services",
      q: "Which of the following statements comparing conventional and digital signatures are **NOT** true?",
      options: [
        { t: "A digital signature is sent as a separate document from the message.", c: false, p: 431, e: "True (do not select): the sender sends two documents, the message and the signature." },
        { t: "A conventional signature is verified by comparing it with a copy of the signature on file.", c: false, p: 431, e: "True (do not select): the recipient needs a copy of the signature on file." },
        { t: "To verify a digital signature, the recipient compares it with a stored copy of the sender's signature.", c: true, p: 431, e: "NOT true (select it): no copy is stored; a verification technique is applied to the message and signature." },
        { t: "A digital signature of one message can be reused to verify another message from the same sender.", c: true, p: 432, e: "NOT true (select it): each message needs its own new signature." },
        { t: "Without a time factor such as a timestamp, a copy of a digitally signed document cannot be distinguished from the original.", c: false, p: 432, e: "True (do not select): this 'duplicity' issue allows replay of signed documents." }
      ]
    },
    {
      id: "F17-33",
      section: "17.4 Other Security Services",
      q: "In entity authentication, which of the following witnesses belong to the category **something possessed**?",
      options: [
        { t: "Passport", c: true, p: 436, e: "An object the claimant has that proves their identity." },
        { t: "Driver's license", c: true, p: 436, e: "Listed as something possessed." },
        { t: "Smart card", c: true, p: 436, e: "Listed as something possessed." },
        { t: "Credit card", c: true, p: 436, e: "Listed as something possessed." },
        { t: "PIN", c: false, p: 436, e: "A PIN is something known (like a password or private key)." }
      ]
    },
    {
      id: "F17-34",
      section: "17.4 Other Security Services",
      q: "Which of the following statements about entity authentication are true?",
      options: [
        { t: "Entity authentication happens in real time, while data-origin authentication may not.", c: true, p: 435, e: "E.g. getting cash from an ATM vs. authenticating an email." },
        { t: "Entity authentication authenticates the claimant for the entire duration of a session.", c: true, p: 435, e: "Message authentication must be repeated for each new message." },
        { t: "In challenge-response, the claimant proves knowledge of a secret without revealing it; the challenge is a time-varying value such as a random number or timestamp.", c: true, p: 436, e: "The claimant applies a function to the challenge and returns the response." },
        { t: "In zero-knowledge authentication, the verifier learns only whether the claimant has the secret: a single bit of information.", c: true, p: 436, e: "E.g. the claimant returns R = C^(1/2) mod n; the verifier checks R^2 mod n = C without learning p and q." },
        { t: "In biometric verification, a person's feature is matched against a single record (one-to-one); identification matches against all records (one-to-many).", c: true, p: 437, e: "Verification: checking a cheque signature; identification: allowing only employees into a building." }
      ]
    },
    {
      id: "F17-35",
      section: "17.5 Key Management",
      q: "Which of the following statements about key management are true?",
      options: [
        { t: "With a key-distribution center (KDC), each member establishes a shared secret key with the KDC.", c: true, p: 438, e: "E.g. K_Alice between Alice and the KDC, K_Bob between Bob and the KDC." },
        { t: "A session symmetric key created through the KDC is used only once.", c: true, p: 438, e: "Alice requests a session (temporary) key for herself and Bob." },
        { t: "Public announcement of public keys (e.g. on a web site) is subject to forgery.", c: true, p: 438, e: "Eve could announce a forged public key claiming to be Bob's." },
        { t: "A trusted center keeps a directory of public keys and requires each user to register and prove their identity.", c: true, p: 439, e: "The directory is dynamically updated and can be publicly advertised." },
        { t: "A certification authority (CA) signs the certificate with its own private key.", c: true, p: 439, e: "This prevents the certificate itself from being forged." }
      ]
    },
    {
      id: "F17-36",
      section: "17.5 Key Management",
      q: "Bob's public key is published in a certificate issued by a certification authority (CA). Which key does Alice use to check the certificate and extract Bob's public key?",
      options: [
        { t: "The CA's public key", c: true, p: 439, e: "The CA signs the certificate with its private key; anyone uses the CA's well-known public key to verify it and extract Bob's key." },
        { t: "The CA's private key", c: false, p: 439, e: "Only the CA has its private key; it is used for signing the certificate." },
        { t: "Bob's private key", c: false, p: 426, e: "Bob never reveals his private key." },
        { t: "Bob's public key", c: false, p: 439, e: "Circular: Bob's public key is what Alice is trying to obtain securely." },
        { t: "A secret key shared between Alice and a KDC", c: false, p: 438, e: "A KDC is used for symmetric-key distribution, not for verifying public-key certificates." }
      ]
    }
  ]
});
