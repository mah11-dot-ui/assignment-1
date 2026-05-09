const contactInfo = [
  {
    icon: "📧",
    label: "Email",
    value: "mahmoodhassan@email.com",
    href: "https://mail.google.com/mail/u/0/#inbox?compose=CllgCJlKFcCFSRTbFnFtbXhfMzmPZbNKBJjCGpJnHqhCKbcnjrqMwLWQSpSkcBZLjrPHXJpsKgB",
  },
  {
    icon: "📞",
    label: "Whatsapp",
    value: "+880 1716157704",
    href: "https://api.whatsapp.com/send?phone=8801716157704&text=%F0%9F%99%82i%20need%20help%20to",
  },
  {
    icon: "📍",
    label: "Address",
    value: "Dhaka, Bangladesh",
    href: "https://www.google.com/maps/place/Dhaka/@23.7810672,90.2548734,11z/data=!3m1!4b1!4m6!3m5!1s0x3755b8b087026b81:0x8fa563bbdd5904c2!8m2!3d23.804093!4d90.4152376!16zL20vMGZuYjQ?entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/mah11-dot-ui",
    href: "https://github.com/mah11-dot-ui",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3">Get In Touch</h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            Have a project in mind or just want to say hi? Feel free to reach
            out — I&apos;m always open to new opportunities and conversations.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition flex items-start gap-4"
            >
              <span className="text-3xl">{item.icon}</span>
              <div>
                <p className="text-sm text-gray-400 font-medium mb-1">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="text-gray-800 font-semibold hover:text-blue-500 transition break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-gray-800 font-semibold">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="bg-white border rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
          <form className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-600">
                Subject
              </label>
              <input
                type="text"
                placeholder="Project Inquiry"
                className="border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-600">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Write your message here..."
                className="border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
