import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

export default function AboutTBLulla() {
  return (
    <Layout>
      <div className="relative min-h-[calc(100vh-160px)] bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 overflow-hidden pt-28 sm:pt-32 pb-20">
        {/* Background Decorative Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-100/30 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Switcher & Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            {/* Switch Tabs */}
            <div className="inline-flex p-1.5 bg-white/90 backdrop-blur-sm border border-emerald-100 rounded-2xl shadow-sm mb-6">
              <Link
                to="/about-tb-lulla"
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 text-white shadow-md transition-all no-underline"
              >
                About T.B. Lulla
              </Link>
              <Link
                to="/about-kishor-lulla"
                className="px-6 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/60 transition-all no-underline"
              >
                About Kishor Lulla
              </Link>
            </div>

            {/* Founder's Legacy Badge */}
            <div>
              <div className="inline-flex items-center px-4 py-1.5 bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-sm font-medium rounded-full mb-4">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
                Founder&apos;s Legacy
              </div>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
              Remembering <span className="text-emerald-700">T.B. Lulla</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mt-2 font-medium">
              Shri. Totaram Bhojraj Lulla (1935 – 2010)
            </p>

            <div className="flex justify-center mt-4">
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full"></div>
            </div>
          </div>

          {/* Main Grid: Photo & Quote on Left, Bio on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
            {/* Left Column: Portrait & Quote */}
            <div className="lg:col-span-5 flex flex-col items-center">
              {/* Photo Card */}
              <div className="relative group w-full max-w-[360px]">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-white p-3 rounded-3xl border border-emerald-100 shadow-xl overflow-hidden">
                  <img
                    src="/TBLulla.jpg"
                    alt="Shri. Totaram Bhojraj Lulla"
                    className="w-full h-auto aspect-[4/5] object-cover rounded-2xl group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="pt-4 pb-2 text-center">
                    <h2 className="text-xl font-bold text-gray-900">
                      Shri. Totaram Bhojraj Lulla
                    </h2>
                    <p className="text-sm text-emerald-700 font-semibold mt-0.5">
                      Fondly remembered as &ldquo;DADDY&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Legacy Quote Card */}
              <div className="w-full max-w-[360px] mt-6 relative bg-white/90 backdrop-blur-sm border border-emerald-200/60 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 text-center">
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed italic">
                  &ldquo;A visionary who laid the foundation for generations of service, transforming challenges into opportunities for social good.&rdquo;
                </p>
              </div>
            </div>

            {/* Right Column: Biography Details */}
            <div className="lg:col-span-7">
              <div className="relative bg-white/90 backdrop-blur-sm border border-emerald-200/50 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="border-b border-emerald-100 pb-4 mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Life Journey &amp; Legacy
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    An extraordinary path of resilience, taxation mastery, and selfless philanthropy
                  </p>
                </div>

                <div className="space-y-5 text-gray-700 text-base sm:text-lg leading-relaxed text-justify">
                  <p className="bg-emerald-50/60 p-5 rounded-2xl border-l-4 border-emerald-500 text-gray-800">
                    Shri. Totaram Bhojraj Lulla, a renowned name in the field of taxation, migrated in 1947 to India along with his father, mother, brothers &amp; sisters after leaving behind well-earned money &amp; well-settled property. His family was staying at Shikarpur in Sindh Prant. He was one of the lakhs of Sindhi people who fortunately could save their lives in spite of slaying in the train from Sindh to Gujarat.
                  </p>

                  <p>
                    Born on 12th Oct 1935, he completed his post graduation of Law degree from Govt Law College, Mumbai. For his fees &amp; expenses, he sold toffees in local trains of Mumbai. As a Sales Tax inspector from Mumbai he was transferred to Kolhapur &amp; then to Sangli, where he started practice in taxation in the year 1958, after resigning from the Sales Tax Department.
                  </p>

                  <p>
                    Due to his calm, quiet &amp; non-greedy nature, he became &ldquo;DADDY&rdquo;, not only of his two sons but also of the entire community. A book &ldquo;Sindhu te Krishna&rdquo; was published when he was 71, to present before the Maharashtrian Community about the struggle faced by entire Sindhi&apos;s at the time of partition.
                  </p>

                  <p>
                    He passed away on 28th Sept 2010 leaving behind his wife, two sons, grandson &amp; grand daughter. The achievements in his life are commendable, and his legacy continues through the T.B. Lulla Charitable Foundation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
