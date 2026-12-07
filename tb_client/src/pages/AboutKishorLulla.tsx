import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

export default function AboutKishorLulla() {
  return (
    <Layout>
      <div className="relative min-h-[calc(100vh-160px)] bg-gradient-to-br from-gray-50 via-white to-blue-50/30 overflow-hidden pt-28 sm:pt-32 pb-20">
        {/* Background Decorative Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Switcher & Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            {/* Switch Tabs */}
            <div className="inline-flex p-1.5 bg-white/90 backdrop-blur-sm border border-blue-100 rounded-2xl shadow-sm mb-6">
              <Link
                to="/about-tb-lulla"
                className="px-6 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:text-blue-700 hover:bg-blue-50/60 transition-all no-underline"
              >
                About T.B. Lulla
              </Link>
              <Link
                to="/about-kishor-lulla"
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 text-white shadow-md transition-all no-underline"
              >
                About Kishor Lulla
              </Link>
            </div>

            {/* Leadership & Legacy Badge */}
            <div>
              <div className="inline-flex items-center px-4 py-1.5 bg-blue-50 border border-blue-200/60 text-blue-700 text-sm font-medium rounded-full mb-4">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Leadership &amp; Legacy
              </div>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
              About <span className="text-blue-600">Kishor Lulla</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mt-2 font-medium">
              Advocate Kishor Lulla (B.Com. LL.B) • Chairman, T.B. Lulla Charitable Foundation
            </p>

            <div className="flex justify-center mt-4">
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
            </div>
          </div>

          {/* Main Grid: Photo & Quote on Left, Bio/Points on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
            {/* Left Column: Portrait & Quote */}
            <div className="lg:col-span-5 flex flex-col items-center">
              {/* Photo Card */}
              <div className="relative group w-full max-w-[360px]">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-white p-3 rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
                  <img
                    src="/KTLulla.jpg"
                    alt="Advocate Kishor Lulla"
                    className="w-full h-auto aspect-[4/5] object-cover rounded-2xl group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="pt-4 pb-2 text-center">
                    <h2 className="text-xl font-bold text-gray-900">
                      Advocate Kishor Lulla
                    </h2>
                    <p className="text-sm text-blue-700 font-semibold mt-0.5">
                      Chairman, T.B. Lulla Charitable Foundation
                    </p>
                  </div>
                </div>
              </div>

              {/* Legacy Quote Card */}
              <div className="w-full max-w-[360px] mt-6 relative bg-white/90 backdrop-blur-sm border border-blue-200/60 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 text-center">
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed italic">
                  &ldquo;His leadership gave birth to initiatives in primary and secondary education, improving the quality of government schools and training teachers to create meaningful impact.&rdquo;
                </p>
              </div>
            </div>

            {/* Right Column: Profile & Contributions Details */}
            <div className="lg:col-span-7">
              <div className="relative bg-white/90 backdrop-blur-sm border border-blue-200/50 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="border-b border-blue-100 pb-4 mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Professional Profile &amp; Contributions
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Sales Tax &amp; GST Consultant since 1980 • Active Social Worker &amp; Consumer Activist
                  </p>
                </div>

                <div className="bg-gradient-to-r from-blue-50/50 to-indigo-50/50 rounded-2xl p-6">
                  <ul className="list-none space-y-4 text-left text-base sm:text-lg text-gray-700 leading-relaxed">
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>Advocate Kishor Lulla is B.Com.LL.B &amp; by profession, he is Sales Tax Consultant since 1980. He is practicing in the firm T.B.Lulla &amp; Company at Sangli, which is established in 1959.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He has also expertise in Goods and Service Tax and Profession Tax.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>His son Amit has also joined him as Sales Tax Consultant and doughter-In-Law Gunjan Lulla joined him as G.S.T. Consultant.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is Member of The Sales Tax Practitioner&apos;s Association of Maharashtra from 2005-06.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is Member of All India Federation of Tax Practitioner&apos;s Association.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>Mr. Lulla is past president of Taxation Consultants Association, Sangli.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>As a paper writer in seminars, study circles &amp; coaching classes, he creates awareness on various topics of GST &amp; also on Right to Information Act.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is actively doing property business under the name of Lulla Estate Developer Pvt Ltd.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is member of CREDAI Sangli.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is Chairman of T.B Lulla Charitable Foundation.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>Other than taxation field, he does a lot of social work of Consumer Awareness since 1986.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>To curb the corruption, he has collected confidential or information of various Government &amp; Semi Government Departments under RTI.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is activist of Akhil Bhartiya Grahak Panchayat.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is Member of Rotary Club of sangli. Kishor Lulla and Amit Lulla are Arch Klumph Society members of Rotary Foundation.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is Past President of Bharat Vikas Parishad, Sangli.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is Managing Committee member of Builders Associations of India,Sangli. He is also a member of Promoters &amp; Builders Association, Sangli.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He continuously writes articles on Taxation, Consumer Awareness, Right to Information Act in news papers and magazines. A number of talks on various subjects were delivered on Radio &amp; TV.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He is recipient of Late Balasaheb Galgale Award 2015 for most active social work.</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-2.5"></div>
                      <span>He has been declared as Sangli Icon in the book published by POLAD.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
