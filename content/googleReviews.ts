export interface GoogleReview {
  id: string;
  reviewerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  dateLabel: string;
  createTime: string;
  comment: string | null;
  originalComment?: string;
}

export const GOOGLE_REVIEW_LINK = "https://share.google/E4gRgxH3OueWCH06i";

export const googleReviews: GoogleReview[] = [
  {
    id: "rohit-kumar-2026-12-11",
    reviewerName: "Rohit Kumar",
    rating: 4,
    dateLabel: "11 Dec 2026",
    createTime: "2026-12-11T10:35:09.050453Z",
    comment:
      "Wellfind Academic offers a different approach to home tuition services. I appreciate the idea of understanding a child's strengths and weaknesses through Growth Checkup before selecting a suitable teacher. A useful platform for parents searching for the best home tutor provider in Patna.",
  },
  {
    id: "kundan-kumar-2026-12-11",
    reviewerName: "Kundan Kumar",
    rating: 4,
    dateLabel: "11 Dec 2026",
    createTime: "2026-12-11T10:28:26.586710Z",
    comment:
      "I was looking for a good home tutor in Patna and came across Wellfind Academic. Their teacher-matching service makes it easier to find a teacher according to the student's requirements. A useful service for parents looking for quality home tuition.",
  },
  {
    id: "basit-ali-2026-12-10",
    reviewerName: "Basit Ali",
    rating: 5,
    dateLabel: "10 Dec 2026",
    createTime: "2026-12-10T05:25:20.049621Z",
    comment:
      "My daughter is in Class 4 and was weak in math. First, a test was taken, then a tutor was sent based on that. In two months, her marks went from 42 to 73. It took some time to match a tutor initially, but after that, everything went smoothly.",
    originalComment:
      "Meri beti class 4 mein hai aur math mein weak thi. Pehle test liya gaya, phir uske hisab se tutor bheja. Do mahine mein marks 42 se 73 aa gaye. Shuru mein tutor match hone mein thoda time laga, lekin uske baad sab smooth raha.",
  },
  {
    id: "devil-2026-12-09",
    reviewerName: "Devil",
    rating: 5,
    dateLabel: "09 Dec 2026",
    createTime: "2026-12-09T05:53:20.233638Z",
    comment:
      "I needed a home tutor for my small child (UKG/01) who would teach with love. Priya Ma'am is very friendly, and the child no longer runs away from studies. The Wellfind team also calls and takes feedback. Initially, I had some difficulty setting up the schedule.",
    originalComment:
      "Chhote bacche (UKG/01) ke liye home tutor chahiye tha jo pyaar se padhaye. Priya Ma'am kaafi friendly hain, aur baccha ab padhai se bhaagta nahi hai. Wellfind team call karke feedback bhi leti hai. Shuru me schedule set karne me thodi dikkat hui thi.",
  },
  {
    id: "rahul-kumar-2026-12-09",
    reviewerName: "Rahul Kumar",
    rating: 5,
    dateLabel: "09 Dec 2026",
    createTime: "2026-12-09T04:04:55.804424Z",
    comment:
      "The student wasn't comfortable with the previous tutor. When I informed Wellfind, they changed the tutor without any fuss. The new teacher teaches with great patience. I liked this replacement option.",
    originalComment:
      "Pichhle tutor ke saath student comfortable nahi tha. Wellfind ko bataya toh unhone bina kisi jhanjhat ke tutor change kar diya. Naye sir kaafi patience se padhate hain. Replacement wala option achha laga.",
  },
  {
    id: "akash-kumar-2026-12-08",
    reviewerName: "Akash Kumar",
    rating: 5,
    dateLabel: "08 Dec 2026",
    createTime: "2026-12-08T23:06:34.257466Z",
    comment:
      "Wellfind is an excellent teaching platform with quality education and supportive teachers. The learning experience is smooth, engaging, and very helpful for students.",
  },
  {
    id: "sanjay-parsas-2026-12-09",
    reviewerName: "Sanjay Parsas",
    rating: 4,
    dateLabel: "09 Dec 2026",
    createTime: "2026-12-09T04:12:20.349947Z",
    comment: "Best home tution service in patna",
  },
  {
    id: "google-user-2026-12-09",
    reviewerName: "Google User",
    rating: 4,
    dateLabel: "09 Dec 2026",
    createTime: "2026-12-09T01:12:14.739632Z",
    comment:
      "Teachers arrive on time and progress reports are provided. A more reasonable fee would be even better, but the rest of the service is good.",
    originalComment:
      "Teachers time pe aate hain aur progress report bhi milti hai. Fee thoda aur reasonable hota toh aur achha hota, baaki service achhi hai.",
  },
  {
    id: "ranjeet-kumar-2026-12-09",
    reviewerName: "Ranjeet Kumar",
    rating: 5,
    dateLabel: "09 Dec 2026",
    createTime: "2026-12-09T03:38:27.164686Z",
    comment: null,
  },
];

export const googleReviewsSummary = {
  totalReviews: googleReviews.length,
  averageRating: Number(
    (
      googleReviews.reduce((sum, review) => sum + review.rating, 0) /
      googleReviews.length
    ).toFixed(1)
  ),
};
