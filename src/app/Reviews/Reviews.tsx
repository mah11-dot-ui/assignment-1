const reviews = [
  {
    name: "Ayesha Rahman",
    role: "Frontend Developer",
    review:
      "Mahmood is an incredibly talented developer. His attention to detail and clean code made our collaboration seamless. Highly recommended!",
    rating: 5,
  },
  {
    name: "Tanvir Ahmed",
    role: "UI/UX Designer",
    review:
      "Working with Mahmood was a great experience. He translated my designs into pixel-perfect components with great efficiency.",
    rating: 5,
  },
  {
    name: "Nusrat Jahan",
    role: "Project Manager",
    review:
      "Mahmood delivered the project on time and exceeded our expectations. His communication and problem-solving skills are top-notch.",
    rating: 4,
  },
  {
    name: "Rafiul Islam",
    role: "Full Stack Developer",
    review:
      "A reliable and skilled developer. Mahmood has a solid understanding of both frontend and backend technologies.",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Reviews</h1>
        <p className="text-gray-500 mt-2 max-w-xl mx-auto">
          What people say about working with me.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="border rounded-xl p-6 shadow-sm hover:shadow-md transition"
          >
            <p className="text-gray-600 mb-4">&quot;{review.review}&quot;</p>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">{review.name}</h3>
                <p className="text-sm text-gray-400">{review.role}</p>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
