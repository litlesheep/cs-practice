/*
 * Foundations Ch 21 — Introduction to Social Media
 */
QuizBank.register({
  id: "f21",
  title: "Foundations Ch 21 — Introduction to Social Media",
  pdfOffset: 514,
  questions: [
    {
      id: "F21-01",
      section: "21.1 Introduction",
      q: "According to the textbook, social media is the result of using which of the following computer science disciplines?",
      options: [
        { t: "Operating systems", c: true, p: 516, e: "The book lists operating systems among the disciplines that social media is built on." },
        { t: "Computer programming", c: true, p: 516, e: "Computer programming is one of the four disciplines the book names." },
        { t: "Computer networks", c: true, p: 516, e: "Computer networks are listed: social media platforms are large-scale websites." },
        { t: "Databases", c: true, p: 516, e: "Databases are listed (e.g. Facebook holds the information about each member)." },
        { t: "All of the above", c: true, p: 516, e: "All four options (a)–(d) are named in the book, so \"All of the above\" is also correct." }
      ]
    },
    {
      id: "F21-02",
      section: "21.2 Facebook",
      q: "Which of the following statements about the friendship relationship in Facebook are true?",
      options: [
        { t: "Friendship is a one-to-one reciprocal (two-way) relationship.", c: true, p: 516, e: "If John is a friend of Lucie, Lucie is also a friend of John." },
        { t: "Friendship is transitive: a friend of a friend is automatically a friend.", c: false, p: 516, e: "The relationship does not propagate; John or Ann must request friendship from the other." },
        { t: "Facebook adds a link between two members only after a friendship request is made and approved.", c: true, p: 517, e: "Facebook holds each member's information and adds a link once friendship is requested and approved." },
        { t: "The friendships can be modeled as an undirected graph: members are nodes, friendships are edges.", c: true, p: 517, e: "Because friendship is reciprocal, each link (Figure 21.2) has no direction, i.e. an undirected edge." },
        { t: "Two members can become friends only if they belong to the same network (school, city, company).", c: false, p: 516, e: "Any member can request friendship from any other; network membership is not a condition (not in the textbook)." }
      ]
    },
    {
      id: "F21-03",
      section: "21.2 Facebook",
      q: "A Facebook site has eight members M1–M8. The following friendship requests are made and all accepted (Figure 21.2). Which members have **exactly one** friend?",
      code: "1. M1 requests friendship from M2\n2. M2 requests friendship from M5\n3. M3 requests friendship from M2\n4. M4 requests friendship from M7\n5. M6 requests friendship from M3\n6. M7 requests friendship from M6\n7. M8 requests friendship from M2",
      options: [
        { t: "M1", c: true, p: 517, e: "M1's only friend is M2 (degree 1)." },
        { t: "M4", c: true, p: 517, e: "M4's only friend is M7 (degree 1)." },
        { t: "M5", c: true, p: 517, e: "M5's only friend is M2 (degree 1)." },
        { t: "M6", c: false, p: 517, e: "M6 has two friends: M3 (request 5) and M7 (request 6)." },
        { t: "M8", c: true, p: 517, e: "M8's only friend is M2 (degree 1)." }
      ]
    },
    {
      id: "F21-04",
      section: "21.2 Facebook",
      q: "Consider the eight-member Facebook site after the seven accepted friendship requests of Figure 21.2. Which of the following statements are true?",
      code: "Friendships: M1-M2, M2-M5, M3-M2, M4-M7, M6-M3, M7-M6, M8-M2",
      options: [
        { t: "There are 7 friendship links in total.", c: true, p: 517, e: "Each accepted request adds exactly one link; 7 requests give 7 links." },
        { t: "M2 has the most friends (4 friends).", c: true, p: 517, e: "M2's friends are M1, M3, M5 and M8; every other member has at most 2." },
        { t: "Every member is connected to every other member through some chain of friendships.", c: true, p: 517, e: "E.g. M1–M2–M3–M6–M7–M4, and M5, M8 hang off M2, so the graph is connected." },
        { t: "The friendship graph contains a cycle.", c: false, p: 517, e: "8 members, 7 links and connected means the graph is a tree, so it has no cycle." },
        { t: "The sum of the numbers of friends of all eight members is 14.", c: true, p: 517, e: "Degrees 1+4+2+1+1+2+2+1 = 14 = 2 × 7 links (each link is counted twice)." }
      ]
    },
    {
      id: "F21-05",
      section: "21.2 Facebook",
      q: "In the eight-member Facebook site of Figure 21.2, who can see what is posted by M3?",
      code: "Friendships: M1-M2, M2-M5, M3-M2, M4-M7, M6-M3, M7-M6, M8-M2",
      options: [
        { t: "M2", c: true, p: 518, e: "M2 is a friend of M3 (request 3), so M2 sees M3's posts." },
        { t: "M6", c: true, p: 518, e: "M6 is a friend of M3 (request 5), so M6 sees M3's posts." },
        { t: "M7", c: false, p: 518, e: "M7 is a friend of M6, not of M3; a friend of a friend does not see the post." },
        { t: "M1", c: false, p: 518, e: "M1 is a friend of M2 only, not of M3." },
        { t: "None of the above", c: false, p: 518, e: "Wrong: M2 and M6 can see the post (Figure 21.3)." }
      ]
    },
    {
      id: "F21-06",
      section: "21.2 Facebook",
      q: "A social-media site has 8 members. Which of the following counts are correct? (Facebook friendship is two-way; Twitter following is one-way.)",
      options: [
        { t: "Maximum number of distinct Facebook friendship links: 28", c: true, p: 516, e: "Undirected pairs: C(8,2) = 8×7/2 = 28." },
        { t: "Maximum number of distinct Twitter follow relationships: 56", c: true, p: 523, e: "Ordered pairs (A follows B is different from B follows A): 8×7 = 56." },
        { t: "Maximum number of distinct Facebook friendship links: 56", c: false, p: 516, e: "56 counts ordered pairs; a friendship is one reciprocal link, so the maximum is 28." },
        { t: "Maximum number of distinct Twitter follow relationships: 28", c: false, p: 523, e: "Following is one-way, so both directions count separately: 56, not 28." },
        { t: "Maximum number of distinct Facebook friendship links: 64", c: false, p: 516, e: "8² = 64 would include a member befriending themself; the correct value is 28." }
      ]
    },
    {
      id: "F21-07",
      section: "21.2 Facebook",
      q: "In Figure 21.2, assume M2 and M5 terminate their friendship (all other friendships remain). Which of the following statements are true?",
      code: "Friendships before: M1-M2, M2-M5, M3-M2, M4-M7, M6-M3, M7-M6, M8-M2",
      options: [
        { t: "M5 has no friends.", c: true, p: 517, e: "M5's only friend was M2; after the friendship ends M5 has none." },
        { t: "What is posted by M5 can be seen by no one.", c: true, p: 517, e: "Posts are seen only by friends, and M5 now has no friends." },
        { t: "What is posted by M2 can be seen by M1, M3 and M8.", c: true, p: 518, e: "M2's remaining friends are M1, M3 and M8." },
        { t: "The site now has 6 friendship links.", c: true, p: 517, e: "7 links − 1 removed = 6." },
        { t: "M1 and M4 are still connected through a chain of friendships.", c: true, p: 517, e: "M1–M2–M3–M6–M7–M4 does not use the removed M2–M5 link." }
      ]
    },
    {
      id: "F21-08",
      section: "21.2 Facebook",
      q: "In Figure 21.2, assume M3 and M8 also become friends (all other friendships remain). Which of the following statements are true?",
      code: "Friendships before: M1-M2, M2-M5, M3-M2, M4-M7, M6-M3, M7-M6, M8-M2",
      options: [
        { t: "What is posted by M3 can now be seen by M2, M6 and M8.", c: true, p: 518, e: "M3's friends become M2, M6 and the new friend M8." },
        { t: "What is posted by M8 can now be seen by M2 and M3.", c: true, p: 518, e: "M8's friends become M2 and M3." },
        { t: "M2 now has 5 friends.", c: false, p: 517, e: "The new link is M3–M8; M2 still has 4 friends (M1, M3, M5, M8)." },
        { t: "M8 can now see what M6 posts.", c: false, p: 518, e: "M6 is a friend of M3, not of M8; a friend of a friend does not see posts." },
        { t: "The site still has 7 friendship links.", c: false, p: 517, e: "7 + 1 new link = 8 links." }
      ]
    },
    {
      id: "F21-09",
      section: "21.2 Facebook",
      q: "In the friendship graph of Figure 21.2, which pairs of members have at least one **mutual** friend (a member who is a friend of both)?",
      code: "Friendships: M1-M2, M2-M5, M3-M2, M4-M7, M6-M3, M7-M6, M8-M2",
      options: [
        { t: "M1 and M8", c: true, p: 517, e: "Both are friends of M2, so M2 is a mutual friend." },
        { t: "M3 and M7", c: true, p: 517, e: "Both are friends of M6." },
        { t: "M4 and M7", c: false, p: 517, e: "They are friends of each other, but M4's only friend is M7, so they share no third friend." },
        { t: "M5 and M6", c: false, p: 517, e: "M5's only friend is M2 and M6's friends are M3 and M7; no overlap." },
        { t: "M2 and M6", c: true, p: 517, e: "Both are friends of M3." }
      ]
    },
    {
      id: "F21-10",
      section: "21.2 Facebook",
      q: "When posting a status update on Facebook, which audience settings does the textbook describe for limiting who can see the post?",
      options: [
        { t: "Public", c: true, p: 522, e: "Public lets anyone see the post." },
        { t: "Friends", c: true, p: 522, e: "Friends restricts the post to your friends." },
        { t: "Only me", c: true, p: 522, e: "Only me means no one except you sees the post." },
        { t: "Followers only", c: false, p: 522, e: "Followers belong to Twitter's model, not Facebook's audience settings." },
        { t: "Friends of friends", c: false, p: 522, e: "Not one of the options the book describes (not in the textbook)." }
      ]
    },
    {
      id: "F21-11",
      section: "21.2 Facebook",
      q: "Which of the following statements about exchanging information on Facebook are true?",
      options: [
        { t: "An update (posted news) is limited to 280 characters.", c: false, p: 522, e: "280 is the Twitter tweet limit; a Facebook update can be up to 60 000 characters." },
        { t: "An update can be a long message, a link to a web page, a photo, or a video.", c: true, p: 522, e: "The book lists all of these as possible updates." },
        { t: "Tagging lets you mention a friend in your post.", c: true, p: 522, e: "Click the tag button and select the friend's name." },
        { t: "The share button lets you post an update you received to your own friends.", c: true, p: 522, e: "Share opens a window where you may add comments and repost to your friends." },
        { t: "Your friends' posts appear in your news feed.", c: true, p: 521, e: "To receive your friends' posts, go to your news feed (home button)." }
      ]
    },
    {
      id: "F21-12",
      section: "21.2 Facebook",
      q: "Which of the following is **NOT** a way of finding friends on Facebook described in the textbook?",
      options: [
        { t: "Accepting a Facebook recommendation (people you may know)", c: false, p: 520, e: "Described: based on information provided at sign-up. Not the answer." },
        { t: "Identifying people who regularly contact you by email", c: false, p: 521, e: "Described: choose an email provider and see your email contacts. Not the answer." },
        { t: "Searching for a member by name", c: false, p: 521, e: "Described: type the name in the toolbar search box. Not the answer." },
        { t: "Accepting friendship requests from other members", c: false, p: 521, e: "Described: confirm or decline each request. Not the answer." },
        { t: "Following a member without needing their approval", c: true, p: 521, e: "This is the answer (**NOT** a Facebook way): one-way following without approval is Twitter's model; Facebook friendship needs approval." }
      ]
    },
    {
      id: "F21-13",
      section: "21.2 Facebook",
      q: "Which Facebook page is used **only** for signing up and logging in?",
      options: [
        { t: "Home page", c: true, p: 518, e: "The home page (www.facebook.com) is used only for sign-up (enrolling) and log-in (accessing)." },
        { t: "User page", c: false, p: 518, e: "The user page is the main page you use after logging in, with a toolbar as its first row." },
        { t: "News feed", c: false, p: 521, e: "The news feed shows your friends' posts." },
        { t: "Profile page", c: false, p: 521, e: "A profile page shows a member's information, e.g. when you find someone by search." },
        { t: "Web page", c: false, p: 525, e: "\"Web page\" is the name the book uses for Twitter's join/log-in page, not Facebook's." }
      ]
    },
    {
      id: "F21-14",
      section: "21.3 Twitter",
      q: "Which of the following statements correctly compare Facebook and Twitter?",
      options: [
        { t: "Facebook friendship is a two-way relationship; Twitter following is a one-way relationship.", c: true, p: 523, e: "Friendship is reciprocal; in Twitter members follow other members without the relation being reciprocal." },
        { t: "In Twitter, you must get permission from a member before following them.", c: false, p: 527, e: "No permission is needed (unless that member asks Twitter to block you)." },
        { t: "A Twitter member can see the tweets of the members who follow them.", c: false, p: 524, e: "Tweets go only to followers; you see someone's tweets only if you follow them." },
        { t: "Twitter's follow relationships can be modeled as a directed graph (arrow from follower to followed).", c: true, p: 523, e: "Figure 21.7 shows one-way follower–followed links, i.e. directed edges." },
        { t: "A Twitter member always knows who all of their followers are personally.", c: false, p: 523, e: "Like a celebrity, the followed member may not know who the followers are." }
      ]
    },
    {
      id: "F21-15",
      section: "21.3 Twitter",
      q: "Eight Twitter members follow each other as listed (Figure 21.7). Who can see a tweet posted by M5?",
      code: "M1 follows M2 and M5\nM2 follows M3\nM3 follows M4 and M5\nM4 follows M3 and M8\nM5 follows M2 and M6\nM6 follows M8\nM7 follows M3\nM8 follows M7",
      options: [
        { t: "M1", c: true, p: 524, e: "M1 follows M5, so M1 is a follower and receives M5's tweets." },
        { t: "M2", c: false, p: 524, e: "M5 follows M2, not the other way round; M2 does not receive M5's tweets." },
        { t: "M3", c: true, p: 524, e: "M3 follows M5, so M3 receives M5's tweets." },
        { t: "M6", c: false, p: 524, e: "M5 follows M6; M6 does not follow M5." },
        { t: "M8", c: false, p: 524, e: "M8 follows only M7." }
      ]
    },
    {
      id: "F21-16",
      section: "21.3 Twitter",
      q: "Using the follow list of Figure 21.7, which members follow **exactly two** other members?",
      code: "M1 follows M2 and M5\nM2 follows M3\nM3 follows M4 and M5\nM4 follows M3 and M8\nM5 follows M2 and M6\nM6 follows M8\nM7 follows M3\nM8 follows M7",
      options: [
        { t: "M1", c: true, p: 523, e: "M1 follows M2 and M5." },
        { t: "M3", c: true, p: 523, e: "M3 follows M4 and M5." },
        { t: "M4", c: true, p: 523, e: "M4 follows M3 and M8." },
        { t: "M5", c: true, p: 523, e: "M5 follows M2 and M6." },
        { t: "M6", c: false, p: 523, e: "M6 follows only M8." }
      ]
    },
    {
      id: "F21-17",
      section: "21.3 Twitter",
      q: "Using the follow list of Figure 21.7, which pair of members follow **each other** (a two-way relationship)?",
      code: "M1 follows M2 and M5\nM2 follows M3\nM3 follows M4 and M5\nM4 follows M3 and M8\nM5 follows M2 and M6\nM6 follows M8\nM7 follows M3\nM8 follows M7",
      options: [
        { t: "M3 and M4", c: true, p: 523, e: "M3 follows M4 and M4 follows M3 — the only mutual pair in the list." },
        { t: "M2 and M5", c: false, p: 523, e: "M5 follows M2, but M2 follows only M3." },
        { t: "M7 and M8", c: false, p: 523, e: "M8 follows M7, but M7 follows only M3." },
        { t: "M1 and M2", c: false, p: 523, e: "M1 follows M2, but M2 does not follow M1." },
        { t: "M2 and M3", c: false, p: 523, e: "M2 follows M3, but M3 follows M4 and M5 only." }
      ]
    },
    {
      id: "F21-18",
      section: "21.3 Twitter",
      q: "In Figure 21.7, assume M2 decides to also follow M6. Which of the following statements are true?",
      code: "M1 follows M2 and M5\nM2 follows M3\nM3 follows M4 and M5\nM4 follows M3 and M8\nM5 follows M2 and M6\nM6 follows M8\nM7 follows M3\nM8 follows M7",
      options: [
        { t: "M6's followers are now M5 and M2.", c: true, p: 524, e: "M6 was followed only by M5; M2 is added as a follower." },
        { t: "M2 now follows M3 and M6.", c: true, p: 523, e: "M2's original follow (M3) plus the new one (M6)." },
        { t: "The total number of follow relationships becomes 13.", c: true, p: 523, e: "Original count 2+1+2+2+2+1+1+1 = 12, plus 1 = 13." },
        { t: "Tweets posted by M2 are now received by M6.", c: false, p: 524, e: "Following is one-way: M2 receives M6's tweets, not the reverse." },
        { t: "M6 must approve before M2 can follow it.", c: false, p: 527, e: "No permission is needed to follow a member." }
      ]
    },
    {
      id: "F21-19",
      section: "21.3 Twitter",
      q: "Which of the following statements about sending and receiving tweets are true?",
      options: [
        { t: "A tweet is a short message of at most 280 characters.", c: true, p: 522, e: "Twitter lets members post a tweet of a maximum of 280 characters." },
        { t: "Putting @ in front of a user's name lets your followers click it to see that user's tweets.", c: true, p: 529, e: "The book calls the @ symbol an \"ampersand\"; it refers to another user's tweets." },
        { t: "Putting # in front of a word turns it into a keyword; clicking it shows recent tweets containing that word.", c: true, p: 530, e: "This is a hashtag, used to refer to tweets on a topic from different senders." },
        { t: "Clicking the double arrow on a received tweet retweets it to your own followers.", c: true, p: 530, e: "Double arrow = retweet to your followers." },
        { t: "Twitter adds your profile, including your name, at the top of a tweet and sends a copy to all your followers.", c: true, p: 529, e: "Steps 4 and 5 of composing a new tweet." }
      ]
    },
    {
      id: "F21-20",
      section: "21.3 Twitter",
      q: "Which of the following statements about Twitter are **NOT** true?",
      options: [
        { t: "You can choose who your followers are.", c: true, p: 528, e: "NOT true (so select it): followers find you and decide to follow you; you cannot choose them." },
        { t: "You can ask Twitter to block a specific follower.", c: false, p: 528, e: "True: blocking is possible, so it is not an answer." },
        { t: "To stop following a member, that member must approve the unfollow.", c: true, p: 528, e: "NOT true (so select it): you simply change the follow button to unfollow." },
        { t: "If x follows y and y follows z, then x automatically receives the tweets z posts.", c: true, p: 524, e: "NOT true (so select it): tweets reach only direct followers; x does not follow z (unless y retweets them)." },
        { t: "To receive tweets from a member, you need to follow that member.", c: false, p: 527, e: "True: following is how you receive a member's tweets, so it is not an answer." }
      ]
    }
  ]
});
